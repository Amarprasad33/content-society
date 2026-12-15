import type { Currency, EmployementType } from "@prisma/client";

/** Display helpers that turn raw Job columns into what people read. */

const TYPE_LABELS: Record<EmployementType, string> = {
  Full_time: "Full-time",
  Part_time: "Part-time",
  Internship: "Internship",
  Contract: "Contract",
};

export function jobTypeLabel(type: EmployementType) {
  return TYPE_LABELS[type];
}

/**
 * Compact salary in the job's own currency: 65000 USD → "$65K",
 * 1800000 INR → "₹18L". The schema doesn't store a pay period, so none is shown.
 */
export function formatSalary(amount: number | null, currency: Currency) {
  if (amount == null || amount <= 0) return null;
  return new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
    style: "currency",
    currency,
    notation: "compact",
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  }).format(amount);
}

/**
 * Experience is free text in the post-a-job form, so normalize the common
 * shapes: "2" / "2+" / "2+ years" / "1 yr" → "2 yrs" / "2+ yrs" / "1 yr".
 * Anything else ("Entry level") is shown as written.
 */
export function formatExperience(raw: string | null) {
  const value = raw?.trim();
  if (!value) return null;
  const match = value.match(/^(\d+(?:\.\d+)?)\s*(\+)?\s*(?:years?|yrs?)?\.?$/i);
  if (!match) return value;
  const [, n, plus = ""] = match;
  return `${n}${plus} ${Number(n) === 1 && !plus ? "yr" : "yrs"}`;
}

const DAY = 86_400_000;
const relative = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/** "today", "yesterday", "3 days ago", "2 weeks ago", "4 months ago". */
export function postedLabel(createdAt: Date, now = Date.now()) {
  const days = Math.max(0, Math.floor((now - createdAt.getTime()) / DAY));
  if (days < 7) return relative.format(-days, "day");
  if (days < 30) return `${Math.floor(days / 7)} week${days < 14 ? "" : "s"} ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} month${months === 1 ? "" : "s"} ago`;
  const years = Math.floor(days / 365);
  return `${years} year${years === 1 ? "" : "s"} ago`;
}

/** Listings under three days old get a "New" badge. */
export function isNewListing(createdAt: Date, now = Date.now()) {
  return now - createdAt.getTime() < 3 * DAY;
}

/** "Kettle & Co." → "KC". Used when an org hasn't uploaded a logo. */
export function orgInitials(orgName: string) {
  const words = orgName.match(/[\p{L}\p{N}]+/gu) ?? [];
  return (words.slice(0, 2).map((w) => w[0]).join("") || "?").toUpperCase();
}

const TINTS = ["violet", "ember", "sand"] as const;
export type OrgTint = (typeof TINTS)[number];

/**
 * Fallback-tile color for orgs without a logo. Rotates by position so
 * neighbouring rows never share a color (hashing names clusters badly
 * with only three colors).
 */
export function tintForIndex(index: number): OrgTint {
  return TINTS[index % TINTS.length];
}
