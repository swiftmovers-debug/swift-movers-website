import crypto from "node:crypto";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { connectToDatabase } from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";

const DEFAULT_WHATSAPP_TO =
  process.env.WHATSAPP_ALERT_TO ||
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ||
  "254113769913";

const ALLOWED_SERVICES = new Set([
  "relocation",
  "cleaning",
  "fumigation",
  "relocation_and_cleaning",
  "full_package"
]);

const ALLOWED_CATEGORIES = new Set([
  "local_naivasha",
  "cross_country",
  "commercial_office",
  "packing_only",
  "other"
]);

const ALLOWED_ITEMS = new Set([
  "1-Seater Sofa",
  "2-Seater Sofa",
  "3-Seater Sofa",
  "5-Seater Sofa Set",
  "7-Seater Sofa Set",
  "Glass Table / Dining Set",
  "Fridge",
  "Washing Machine",
  "Dishwasher",
  "Cooker / Oven",
  "Deep Freezer",
  "Water Dispenser",
  "Wardrobe / Chest of Drawers",
  "Office Desks / Chairs"
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 8;

const rateLimitStore =
  globalThis._swiftInquiryRateLimit || (globalThis._swiftInquiryRateLimit = new Map());

function getClientIp(request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim().slice(0, 80);
  }
  const realIp = request.headers.get("x-real-ip");
  return (realIp || "local-client").trim().slice(0, 80);
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { windowStart: now, count: 1 });
    return false;
  }

  entry.count += 1;
  rateLimitStore.set(ip, entry);
  return entry.count > MAX_REQUESTS_PER_WINDOW;
}

function cleanText(value, maxLen) {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, maxLen);
}

function cleanNotes(value, maxLen = 1500) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function generateReferenceCode() {
  const randomNum = crypto.randomInt(100000, 999999);
  return `SWF-${randomNum}`;
}

function normalizeKenyanMobilePhone(rawPhone) {
  if (typeof rawPhone !== "string") return null;
  if (/[\u0000-\u001F\u007F]/.test(rawPhone)) return null;

  const trimmed = rawPhone.trim();
  if (!trimmed || trimmed.length > 25) return null;
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) return null;
  if (trimmed.indexOf("+") > 0) return null;

  const digits = trimmed.replace(/\D/g, "");
  if (/^0([71]\d{8})$/.test(digits)) {
    return `254${digits.slice(1)}`;
  }
  if (/^254([71]\d{8})$/.test(digits)) {
    return digits;
  }
  return null;
}

function formatWhatsAppPhone(raw) {
  const normalized = normalizeKenyanMobilePhone(String(raw || ""));
  if (normalized) return normalized;
  const fallbackNormalized = normalizeKenyanMobilePhone(String(DEFAULT_WHATSAPP_TO || ""));
  return fallbackNormalized || String(DEFAULT_WHATSAPP_TO).replace(/\D/g, "");
}

function formatPreferredDateLabel(rawDate) {
  if (!rawDate) return "Flexible / Not specified";
  if (typeof rawDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(rawDate.trim())) {
    const [y, m, d] = rawDate.trim().split("-").map(Number);
    const utcDate = new Date(Date.UTC(y, m - 1, d));
    return utcDate.toLocaleDateString("en-KE", {
      timeZone: "Africa/Nairobi",
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric"
    });
  }
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return "Flexible / Not specified";
  return parsed.toLocaleDateString("en-KE", {
    timeZone: "Africa/Nairobi",
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "numeric"
  });
}

function buildInquirySummaryLines(inquiryDoc) {
  const formattedDate = formatPreferredDateLabel(inquiryDoc.preferredDate);

  return [
    `New Swift Relocation Movers Inquiry: ${inquiryDoc.referenceCode}`,
    `Name: ${inquiryDoc.fullName}`,
    `Phone / WhatsApp: ${inquiryDoc.phone}`,
    `Email: ${inquiryDoc.email || "Not provided"}`,
    `Service: ${inquiryDoc.serviceType} (${inquiryDoc.moveCategory})`,
    `House / Property Type: ${inquiryDoc.propertySize || "Not specified"}`,
    `Pickup: ${inquiryDoc.pickupLocation}${inquiryDoc.pickupFloor ? ` (${inquiryDoc.pickupFloor})` : ""}`,
    `Drop-off: ${inquiryDoc.dropoffLocation || "Not specified"}${inquiryDoc.dropoffFloor ? ` (${inquiryDoc.dropoffFloor})` : ""}`,
    `Preferred Date: ${formattedDate}`,
    inquiryDoc.bedCount ? `Number of Beds: ${inquiryDoc.bedCount}` : null,
    inquiryDoc.tvSize ? `TV Size: ${inquiryDoc.tvSize}` : null,
    inquiryDoc.selectedItems?.length ? `Key Items: ${inquiryDoc.selectedItems.join(", ")}` : null,
    `Notes: ${inquiryDoc.notes || "None"}`
  ].filter(Boolean);
}

const SERVICE_LABELS = {
  relocation: "Relocation / House Moving",
  cleaning: "Professional Cleaning",
  fumigation: "Fumigation & Pest Control",
  relocation_and_cleaning: "Relocation + Cleaning",
  full_package: "Full Package (Moving + Cleaning + Fumigation)"
};

const CATEGORY_LABELS = {
  local_naivasha: "Local (Naivasha)",
  cross_country: "Cross-Country (Kenya)",
  commercial_office: "Commercial / Office Move",
  packing_only: "Packing & Wrapping Only",
  other: "Other"
};

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatServiceLabel(serviceType) {
  return SERVICE_LABELS[serviceType] || serviceType || "Relocation";
}

function formatCategoryLabel(moveCategory) {
  return CATEGORY_LABELS[moveCategory] || moveCategory || "Local (Naivasha)";
}

function buildInquiryEmailHtml(inquiryDoc) {
  const formattedDate = formatPreferredDateLabel(inquiryDoc.preferredDate);

  const submittedAt = new Date(inquiryDoc.createdAt || Date.now()).toLocaleString("en-KE", {
    timeZone: "Africa/Nairobi",
    dateStyle: "medium",
    timeStyle: "short"
  });

  const waDigits = formatWhatsAppPhone(inquiryDoc.phone);
  const waGreeting = encodeURIComponent(
    `Hello ${inquiryDoc.fullName}, thank you for contacting Swift Relocation Movers (Ref: ${inquiryDoc.referenceCode}). We have received your inquiry and would love to assist you.`
  );
  const waLink = `https://wa.me/${waDigits}?text=${waGreeting}`;
  const telDigits = String(inquiryDoc.phone || "").replace(/[^\d+]/g, "");

  const serviceDisplay = `${formatServiceLabel(inquiryDoc.serviceType)} - ${formatCategoryLabel(inquiryDoc.moveCategory)}`;
  const pickupDisplay = `${inquiryDoc.pickupLocation}${inquiryDoc.pickupFloor ? ` (${inquiryDoc.pickupFloor})` : ""}`;
  const dropoffDisplay = inquiryDoc.dropoffLocation
    ? `${inquiryDoc.dropoffLocation}${inquiryDoc.dropoffFloor ? ` (${inquiryDoc.dropoffFloor})` : ""}`
    : "Not specified";

  const inventoryRows = [];
  if (inquiryDoc.bedCount) {
    inventoryRows.push(`
      <tr>
        <td style="padding:8px 0;color:#64748b;font-size:13px;width:38%;vertical-align:top;">Number of Beds</td>
        <td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(inquiryDoc.bedCount)}</td>
      </tr>
    `);
  }
  if (inquiryDoc.tvSize) {
    inventoryRows.push(`
      <tr>
        <td style="padding:8px 0;color:#64748b;font-size:13px;width:38%;vertical-align:top;">TV Size</td>
        <td style="padding:8px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(inquiryDoc.tvSize)}</td>
      </tr>
    `);
  }
  if (inquiryDoc.selectedItems?.length) {
    const badges = inquiryDoc.selectedItems
      .map(
        (item) =>
          `<span style="display:inline-block;background:#f1f5f9;border:1px solid #cbd5e1;color:#1e293b;font-size:12px;font-weight:500;padding:4px 10px;border-radius:999px;margin:2px 4px 2px 0;">${escapeHtml(item)}</span>`
      )
      .join("");
    inventoryRows.push(`
      <tr>
        <td style="padding:8px 0;color:#64748b;font-size:13px;width:38%;vertical-align:top;">Key Items</td>
        <td style="padding:8px 0;">${badges}</td>
      </tr>
    `);
  }

  const inventorySection = inventoryRows.length
    ? `
      <div style="margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;">
        <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0f766e;margin-bottom:8px;">
          Inventory &amp; Appliances
        </div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${inventoryRows.join("")}
        </table>
      </div>
    `
    : "";

  const notesText = inquiryDoc.notes ? escapeHtml(inquiryDoc.notes).replace(/\r?\n/g, "<br />") : "None provided";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Lead ${escapeHtml(inquiryDoc.referenceCode)}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:20px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background-color:#ffffff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="background:linear-gradient(135deg,#0f172a 0%,#1e3a8a 100%);padding:22px 24px;color:#ffffff;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <div style="font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#93c5fd;font-weight:700;">
                      Swift Relocation Movers
                    </div>
                    <div style="font-size:20px;font-weight:700;margin-top:4px;color:#ffffff;">
                      New Quote Inquiry
                    </div>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;background-color:#f59e0b;color:#0f172a;font-weight:800;font-size:13px;padding:6px 12px;border-radius:8px;letter-spacing:0.04em;">
                      ${escapeHtml(inquiryDoc.referenceCode)}
                    </span>
                  </td>
                </tr>
              </table>
              <div style="margin-top:10px;font-size:12px;color:#cbd5e1;">
                Received ${escapeHtml(submittedAt)} EAT &bull; Source: ${escapeHtml(inquiryDoc.sourcePage || "/")}
              </div>
            </td>
          </tr>

          <tr>
            <td style="background-color:#f8fafc;padding:16px 24px;border-bottom:1px solid #e2e8f0;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding-right:10px;">
                    <a href="${escapeHtml(waLink)}" style="display:inline-block;background-color:#16a34a;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:10px 16px;border-radius:8px;">
                      WhatsApp Client
                    </a>
                  </td>
                  <td>
                    <a href="tel:${escapeHtml(telDigits)}" style="display:inline-block;background-color:#0f172a;color:#ffffff;text-decoration:none;font-size:13px;font-weight:700;padding:10px 16px;border-radius:8px;">
                      Call ${escapeHtml(inquiryDoc.phone)}
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:22px 24px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#1d4ed8;margin-bottom:8px;">
                Client Contact
              </div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                <tr>
                  <td style="padding:7px 0;color:#64748b;font-size:13px;width:38%;">Full Name</td>
                  <td style="padding:7px 0;color:#0f172a;font-size:15px;font-weight:700;">${escapeHtml(inquiryDoc.fullName)}</td>
                </tr>
                <tr>
                  <td style="padding:7px 0;color:#64748b;font-size:13px;">Phone / WhatsApp</td>
                  <td style="padding:7px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(inquiryDoc.phone)}</td>
                </tr>
                <tr>
                  <td style="padding:7px 0;color:#64748b;font-size:13px;">Email Address</td>
                  <td style="padding:7px 0;color:#0f172a;font-size:14px;">${escapeHtml(inquiryDoc.email || "Not provided")}</td>
                </tr>
              </table>

              <div style="margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;">
                <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#1d4ed8;margin-bottom:8px;">
                  Service &amp; Route Details
                </div>
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
                  <tr>
                    <td style="padding:7px 0;color:#64748b;font-size:13px;width:38%;vertical-align:top;">Service Requested</td>
                    <td style="padding:7px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(serviceDisplay)}</td>
                  </tr>
                  <tr>
                    <td style="padding:7px 0;color:#64748b;font-size:13px;">Property Size</td>
                    <td style="padding:7px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(inquiryDoc.propertySize || "Not specified")}</td>
                  </tr>
                  <tr>
                    <td style="padding:7px 0;color:#64748b;font-size:13px;vertical-align:top;">Pickup Location</td>
                    <td style="padding:7px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(pickupDisplay)}</td>
                  </tr>
                  <tr>
                    <td style="padding:7px 0;color:#64748b;font-size:13px;vertical-align:top;">Drop-off Location</td>
                    <td style="padding:7px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(dropoffDisplay)}</td>
                  </tr>
                  <tr>
                    <td style="padding:7px 0;color:#64748b;font-size:13px;">Preferred Date</td>
                    <td style="padding:7px 0;color:#0f172a;font-size:14px;font-weight:600;">${escapeHtml(formattedDate)}</td>
                  </tr>
                </table>
              </div>

              ${inventorySection}

              <div style="margin-top:20px;padding-top:16px;border-top:1px solid #e2e8f0;">
                <div style="font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#1d4ed8;margin-bottom:8px;">
                  Additional Notes
                </div>
                <div style="background-color:#f8fafc;border-left:4px solid #1e3a8a;padding:12px 14px;border-radius:6px;font-size:14px;line-height:1.5;color:#1e293b;">
                  ${notesText}
                </div>
              </div>
            </td>
          </tr>

          <tr>
            <td style="background-color:#f8fafc;padding:14px 24px;border-top:1px solid #e2e8f0;font-size:12px;color:#64748b;text-align:center;">
              Swift Relocation Movers &bull; Naivasha, Kenya &bull; Saved in MongoDB Atlas (${escapeHtml(inquiryDoc.referenceCode)})
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

async function sendOptionalEmailAlert(inquiryDoc) {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const alertTo = process.env.ALERT_EMAIL_TO?.trim();

  if (!smtpHost || !smtpUser || !smtpPass || !alertTo) {
    console.warn("SMTP alert skipped - missing env vars:", {
      hasHost: Boolean(smtpHost),
      hasUser: Boolean(smtpUser),
      hasPass: Boolean(smtpPass),
      hasAlertTo: Boolean(alertTo)
    });
    return;
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: { user: smtpUser, pass: smtpPass }
  });

  const lines = buildInquirySummaryLines(inquiryDoc);

  await transporter.sendMail({
    from: `"Swift Movers Inquiries" <${smtpUser}>`,
    to: alertTo,
    subject: `[${inquiryDoc.referenceCode}] New Inquiry - ${inquiryDoc.fullName} (${inquiryDoc.pickupLocation})`,
    text: lines.join("\n"),
    ...(inquiryDoc.email ? { replyTo: inquiryDoc.email } : {}),
    html: buildInquiryEmailHtml(inquiryDoc)
  });
}

async function sendOptionalWhatsAppAlert(inquiryDoc) {
  const recipient = formatWhatsAppPhone(process.env.WHATSAPP_ALERT_TO || DEFAULT_WHATSAPP_TO);
  const summaryText = buildInquirySummaryLines(inquiryDoc).join("\n");
  const provider = (process.env.WHATSAPP_PROVIDER || "").trim().toLowerCase();

  const metaToken = process.env.WHATSAPP_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const webhookUrl = process.env.WHATSAPP_WEBHOOK_URL;

  if (provider !== "webhook" && metaToken && phoneNumberId) {
    const res = await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${metaToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        recipient_type: "individual",
        to: recipient,
        type: "text",
        text: {
          preview_url: false,
          body: summaryText
        }
      })
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`WhatsApp Cloud API ${res.status}: ${errBody.slice(0, 300)}`);
    }
    return;
  }

  if (webhookUrl && provider !== "meta") {
    const headers = { "Content-Type": "application/json" };
    if (process.env.WHATSAPP_WEBHOOK_TOKEN) {
      headers.Authorization = `Bearer ${process.env.WHATSAPP_WEBHOOK_TOKEN}`;
    }

    const res = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        to: recipient,
        referenceCode: inquiryDoc.referenceCode,
        message: summaryText,
        inquiry: {
          fullName: inquiryDoc.fullName,
          phone: inquiryDoc.phone,
          email: inquiryDoc.email,
          serviceType: inquiryDoc.serviceType,
          moveCategory: inquiryDoc.moveCategory,
          propertySize: inquiryDoc.propertySize,
          pickupLocation: inquiryDoc.pickupLocation,
          pickupFloor: inquiryDoc.pickupFloor,
          dropoffLocation: inquiryDoc.dropoffLocation,
          dropoffFloor: inquiryDoc.dropoffFloor,
          preferredDate: inquiryDoc.preferredDate,
          selectedItems: inquiryDoc.selectedItems,
          bedCount: inquiryDoc.bedCount,
          tvSize: inquiryDoc.tvSize,
          notes: inquiryDoc.notes,
          sourcePage: inquiryDoc.sourcePage
        }
      })
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      throw new Error(`WhatsApp webhook ${res.status}: ${errBody.slice(0, 300)}`);
    }
  }
}

async function dispatchLeadNotifications(inquiryDoc) {
  const results = await Promise.allSettled([
    sendOptionalEmailAlert(inquiryDoc),
    sendOptionalWhatsAppAlert(inquiryDoc)
  ]);

  results.forEach((result, idx) => {
    if (result.status === "rejected") {
      const channel = idx === 0 ? "email" : "WhatsApp";
      console.error(`Optional ${channel} alert failed (inquiry still saved):`, result.reason?.message || result.reason);
    }
  });
}

export async function POST(request) {
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many inquiries sent from this connection. Please wait a few minutes and try again."
      },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const honeypot = cleanText(body?.companyWebsite || body?.website || "", 120);
  if (honeypot) {
    return NextResponse.json(
      {
        ok: true,
        referenceCode: generateReferenceCode(),
        message: "Inquiry received. Our team will reach out shortly."
      },
      { status: 201 }
    );
  }

  const fullName = cleanText(body?.fullName, 120);
  const phone = normalizeKenyanMobilePhone(body?.phone);
  const email = cleanText(body?.email, 160).toLowerCase();
  const rawServiceType = cleanText(body?.serviceType, 50).toLowerCase();
  const rawMoveCategory = cleanText(body?.moveCategory, 50).toLowerCase();
  const propertySize = cleanText(body?.propertySize || body?.houseType || "", 80);
  const pickupLocation = cleanText(body?.pickupLocation, 180);
  const pickupFloor = cleanText(body?.pickupFloor, 60);
  const dropoffLocation = cleanText(body?.dropoffLocation, 180);
  const dropoffFloor = cleanText(body?.dropoffFloor, 60);
  const bedCount = cleanText(body?.bedCount, 20);
  const tvSize = cleanText(body?.tvSize, 40);
  const notes = cleanNotes(body?.notes, 1500);
  const sourcePage = cleanText(body?.sourcePage, 120) || "/";

  const selectedItems = Array.isArray(body?.selectedItems)
    ? body.selectedItems
        .map((item) => cleanText(item, 60))
        .filter((item) => ALLOWED_ITEMS.has(item))
        .slice(0, 20)
    : [];

  if (!fullName || fullName.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your full name." },
      { status: 400 }
    );
  }

  if (!phone) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid Kenyan phone or WhatsApp number (e.g. 0115013660 or +254115013660)." },
      { status: 400 }
    );
  }

  if (!pickupLocation || pickupLocation.length < 2) {
    return NextResponse.json(
      { ok: false, error: "Please enter your pickup location." },
      { status: 400 }
    );
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address or leave it blank." },
      { status: 400 }
    );
  }

  let preferredDate = null;
  const rawPreferredDate = body?.preferredDate || body?.moveDate || "";
  if (rawPreferredDate) {
    const rawStr = String(rawPreferredDate).trim();
    const normalizedInput = /^\d{4}-\d{2}-\d{2}$/.test(rawStr) ? `${rawStr}T12:00:00Z` : rawStr;
    const parsed = new Date(normalizedInput);
    if (!Number.isNaN(parsed.getTime())) {
      preferredDate = parsed;
    }
  }

  const serviceType = ALLOWED_SERVICES.has(rawServiceType) ? rawServiceType : "relocation";
  const moveCategory = ALLOWED_CATEGORIES.has(rawMoveCategory)
    ? rawMoveCategory
    : "local_naivasha";

  try {
    await connectToDatabase();

    let created = null;
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const referenceCode = generateReferenceCode();
      try {
        created = await Inquiry.create({
          referenceCode,
          fullName,
          phone,
          email,
          serviceType,
          moveCategory,
          propertySize,
          pickupLocation,
          pickupFloor,
          dropoffLocation,
          dropoffFloor,
          preferredDate,
          selectedItems,
          bedCount,
          tvSize,
          notes,
          sourcePage,
          submittedFromIp: clientIp
        });
        break;
      } catch (err) {
        if (err?.code === 11000 && attempt < 4) {
          continue;
        }
        throw err;
      }
    }

    await dispatchLeadNotifications(created);

    return NextResponse.json(
      {
        ok: true,
        referenceCode: created.referenceCode,
        message: "Thank you! Your inquiry has been received."
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error saving inquiry:", err);
    const detailCode = err?.name || (err?.message?.includes("MONGODB_URI") ? "MISSING_MONGODB_URI" : "DB_OR_SERVER_ERROR");
    return NextResponse.json(
      {
        ok: false,
        code: detailCode,
        error: "Unable to submit your inquiry right now. Please try again shortly."
      },
      { status: 500 }
    );
  }
}
