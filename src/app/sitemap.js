import { SITE_CONFIG, CORRIDORS, FEATURED_ESTATE_PAGES, SERVICE_LANDING_PAGES } from "@/lib/routesData";

export default function sitemap() {
  const baseUrl = SITE_CONFIG.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/services",
    "/routes",
    "/about",
    "/contact",
    "/privacy",
    "/terms"
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "" ? 1.0 : 0.8
  }));

  const estateRoutes = FEATURED_ESTATE_PAGES.map((estate) => ({
    url: `${baseUrl}/areas/${estate.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.9
  }));

  const serviceRoutes = SERVICE_LANDING_PAGES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85
  }));

  const corridorRoutes = CORRIDORS.map((route) => ({
    url: `${baseUrl}/${route.slug}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.8
  }));

  return [...staticRoutes, ...estateRoutes, ...serviceRoutes, ...corridorRoutes];
}