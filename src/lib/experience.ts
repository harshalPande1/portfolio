import { cacheLife } from "next/cache";

/**
 * Whole years between `isoDate` and today, so "years of experience"
 * stays correct without editing the content. Cached for a day.
 */
export async function getYearsSince(isoDate: string): Promise<number> {
  "use cache";
  cacheLife("days");

  const start = new Date(isoDate);
  const now = new Date();

  let years = now.getUTCFullYear() - start.getUTCFullYear();
  const beforeAnniversary =
    now.getUTCMonth() < start.getUTCMonth() ||
    (now.getUTCMonth() === start.getUTCMonth() && now.getUTCDate() < start.getUTCDate());

  if (beforeAnniversary) years -= 1;
  return Math.max(years, 1);
}
