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
 * 1. Drop the image into `public/culture/` — WebP, at least 1400px on the
 *    long edge. Portrait and landscape both work; the wall is a masonry
 *    layout, so nothing gets cropped to fit a grid.
 * 2. Add one entry to `gallery` below: `src` is the path under /culture,
 *    `caption` is what it is, `year` is optional.
 * 3. Commit. That is the whole process — no build step, no CMS.
 *
 * The first entry is the lead and runs full width, so give that slot a wide
 * frame. Everything after it keeps its own proportions.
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

export const album = {
  heading: "The album",
  standfirst:
    "Most of the practice went up to Kalasa, in the coffee country west of Chikkamagaluru — a plantation, a waterfall and a long walk up a ridge.",
} as const;

/**
 * The album.
 *
 * Supplied by the firm as phone photographs and graded for the page: the
 * midday highlights pulled back, contrast lifted, and the greens taken off
 * the boil so eight frames shot at different moments sit together. Nothing is
 * retouched beyond that.
 *
 * The year is the year the firm sent them. Captions describe what is in the
 * frame and nothing more.
 */
export const gallery: readonly Photo[] = [
  {
    src: "/culture/kalasa-team.webp",
    alt: "The TaxWise team in matching white shirts and caps, lined up along a brick path under tall areca palms.",
    caption: "The whole practice, in the plantation.",
    year: "2026",
  },
  {
    src: "/culture/kalasa-ridge.webp",
    alt: "The team standing in a line along a red-earth ridge, hills and a heavy cloudbank behind them.",
    caption: "On the ridge, with the weather coming in.",
    year: "2026",
  },
  {
    src: "/culture/kalasa-falls.webp",
    alt: "A group sitting together on wet rock at the foot of a waterfall.",
    caption: "The falls.",
    year: "2026",
  },
  {
    src: "/culture/kalasa-steps.webp",
    alt: "The team crowded onto the steps of a small green and yellow building, hills visible beyond.",
    caption: "Everyone on the steps.",
    year: "2026",
  },
  {
    src: "/culture/kalasa-ghats.webp",
    alt: "The team on a grassy hilltop with the Western Ghats ranged behind them.",
    caption: "The Western Ghats, from the top.",
    year: "2026",
  },
  {
    src: "/culture/kalasa-falls-group.webp",
    alt: "Colleagues standing barefoot in the shallows at the foot of the waterfall.",
    caption: "Into the water.",
    year: "2026",
  },
  {
    src: "/culture/kalasa-plantation-four.webp",
    alt: "Four colleagues with their arms around each other among the areca palms.",
    caption: "Among the areca.",
    year: "2026",
  },
  {
    src: "/culture/kalasa-plantation-two.webp",
    alt: "Two colleagues standing together on the brick path through the plantation.",
    caption: "On the path.",
    year: "2026",
  },
] as const;
