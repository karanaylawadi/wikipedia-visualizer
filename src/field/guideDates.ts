import updatedDates from "../../content/guides/updated-dates.json" with { type: "json" };

// Dates come from git history via scripts/update-guide-dates.mjs: the UTC day
// a guide's reader-visible content last changed. A guide with no recorded
// date shows no date rather than a guessed one.
const UPDATED: Readonly<Record<string, string>> = updatedDates;

export function guideUpdated(slug: string): string | undefined {
  const date = UPDATED[slug];
  return date && /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : undefined;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "2027-01-01" -> "1 Jan 2027", without time-zone shifts.
export function formatGuideDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
}
