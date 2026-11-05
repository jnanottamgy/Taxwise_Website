/**
 * Culture.
 *
 * The page the firm asked for to carry team outings and the things the
 * practice has been through together. The photographs are not in yet, so the
 * page is built to stand on its own without them and to fill out as they
 * arrive — rather than shipped as an empty grid waiting to be rescued.
 *
 * Nothing on this page is an invented value statement. Each principle below
 * restates something the firm has already published about itself: the team is
 * in-house and on one payroll, the compliance record is unbroken, and the
 * practice now runs across three cities.
 *
 * ADDING PHOTOGRAPHS
 * ------------------
 * 1. Drop the image into `public/culture/` — JPEG or WebP, landscape, at
 *    least 1600px on the long edge.
 * 2. Add one entry to `gallery` below: `src` is the path under /culture,
 *    `caption` is what it is, `year` is optional.
 * 3. Commit. That is the whole process — no build step, no CMS.
 *
 * `alt` is required by the type on purpose. A photograph of your own team is
 * exactly the kind of image a screen-reader user is entitled to a real
 * description of.
 */

export type Photo = {
  src: string;
  /** What the picture is, for anyone who cannot see it. Required. */
  alt: string;
  /** Shown under the frame. Keep it short. */
  caption: string;
  /** Optional, e.g. "2026". Set in the gold mono. */
  year?: string;
};

export const culture = {
  label: "Culture",
  headline: "The practice behind the filings.",
  standfirst:
    "A compliance calendar is a demanding thing to run a company around. What makes it work is a team that has been together long enough to know how each other works — thirty-odd people, on one payroll, across three cities.",
} as const;

export const principles = [
  {
    title: "Everyone is in-house",
    body: "Chartered accountants, legal, company secretarial and engineering are all on our own payroll. Nothing is sub-contracted and there is no associate network, which means one point of accountability for your file and the same faces on it next year.",
  },
  {
    title: "The calendar is the culture",
    body: "The practice runs to a filing calendar rather than against a deadline. That discipline is why the firm has not missed a statutory deadline since it was founded — and why nobody here spends the last week of a quarter firefighting.",
  },
  {
    title: "Three cities, one team",
    body: "Bengaluru, Chennai and now Singapore. The offices are in different jurisdictions; the team is not divided by them. Work crosses the corridor without being handed over, which is the whole point of having people on both sides of it.",
  },
] as const;

/**
 * The album. Empty until the firm supplies photographs — see the note at the
 * top of this file for how to add one.
 */
export const gallery: readonly Photo[] = [] as const;
