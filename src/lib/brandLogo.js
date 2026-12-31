export const NEW_YEAR_START_MS = new Date("2026-12-29T00:00:00+03:00").getTime();
export const NEW_YEAR_END_MS = new Date("2027-01-06T00:00:00+03:00").getTime();


export function isNewYearSeason(nowMs = Date.now()) {
  return nowMs >= NEW_YEAR_START_MS && nowMs < NEW_YEAR_END_MS;
}

export function getBrandLogoSrc(variant = "light", nowMs = Date.now()) {
  const isNewYearSeason = nowMs >= NEW_YEAR_START_MS && nowMs < NEW_YEAR_END_MS;
  if (!isNewYearSeason) {
    return "/Images/Swift Movers Logo.webp";
  }
  if (variant === "dark") {
    return "/Images/new-year-logo-dark.webp";
  }
  if (variant === "ring") {
    return "/Images/new-year-logo-ring.webp";
  }
  return "/Images/new-year-logo-light.webp";
}
