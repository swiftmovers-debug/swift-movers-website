import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import Inquiry from "@/models/Inquiry";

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

async function sendOptionalEmailAlert(inquiryDoc) {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const alertTo = process.env.ALERT_EMAIL_TO;

  if (!smtpHost || !smtpUser || !smtpPass || !alertTo) {
    return;
  }

  try {
    const loadMailer = new Function("m", "return import(m);"); const nodemailer = await loadMailer("nodemailer");
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass }
    });

    const lines = [
      `New Swift Relocation Movers Inquiry: ${inquiryDoc.referenceCode}`,
      `Name: ${inquiryDoc.fullName}`,
      `Phone / WhatsApp: ${inquiryDoc.phone}`,
      `Email: ${inquiryDoc.email || "Not provided"}`,
      `Service: ${inquiryDoc.serviceType} (${inquiryDoc.moveCategory})`,
      `House / Property Type: ${inquiryDoc.propertySize || "Not specified"}`,
      `Pickup: ${inquiryDoc.pickupLocation}${inquiryDoc.pickupFloor ? ` (${inquiryDoc.pickupFloor})` : ""}`,
      `Drop-off: ${inquiryDoc.dropoffLocation || "Not specified"}${inquiryDoc.dropoffFloor ? ` (${inquiryDoc.dropoffFloor})` : ""}`,
      `Preferred Date: ${
        inquiryDoc.preferredDate
          ? new Date(inquiryDoc.preferredDate).toISOString().slice(0, 10)
          : "Not specified"
      }`,
      inquiryDoc.bedCount ? `Number of Beds: ${inquiryDoc.bedCount}` : null,
      inquiryDoc.tvSize ? `TV Size: ${inquiryDoc.tvSize}` : null,
      inquiryDoc.selectedItems?.length ? `Key Items: ${inquiryDoc.selectedItems.join(", ")}` : null,
      `Notes: ${inquiryDoc.notes || "None"}`
    ].filter(Boolean);

    await transporter.sendMail({
      from: `"Swift Movers Inquiries" <${smtpUser}>`,
      to: alertTo,
      subject: `[${inquiryDoc.referenceCode}] New Inquiry — ${inquiryDoc.fullName} (${inquiryDoc.pickupLocation})`,
      text: lines.join("\n")
    });
  } catch (err) {
    console.error("Optional email alert failed (inquiry still saved):", err.message);
  }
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

  // Honeypot check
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
  const phone = cleanText(body?.phone, 40);
  const email = cleanText(body?.email, 160).toLowerCase();
  const rawServiceType = cleanText(body?.serviceType, 50).toLowerCase();
  const rawMoveCategory = cleanText(body?.moveCategory, 50).toLowerCase();
  const propertySize = cleanText(body?.propertySize, 80);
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

  const digitsOnlyPhone = phone.replace(/\D/g, "");
  if (!phone || digitsOnlyPhone.length < 7) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid phone or WhatsApp number." },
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
  if (body?.preferredDate) {
    const parsed = new Date(body.preferredDate);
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

    await sendOptionalEmailAlert(created);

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
    return NextResponse.json(
      { ok: false, error: "Unable to submit your inquiry right now. Please try again shortly." },
      { status: 500 }
    );
  }
}

