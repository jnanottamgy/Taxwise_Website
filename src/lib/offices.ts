/**
 * Where the practice is.
 *
 * Taken from the firm's own director-profile deck (November 2026), which is
 * the first material to carry the Singapore office. Bengaluru remains the head
 * office and the only one with a verified map listing; Chennai is an
 * appointment-only presence rather than a walk-in address, and Singapore is
 * the new international office.
 *
 * Each office carries only what the firm has published for it. Chennai has no
 * street address in the source, so it has none here — a plausible-looking
 * address is worse than an honest "by appointment".
 */

export type Office = {
  city: string;
  /** The one-word standing of the office, set in the gold marginal mono. */
  kind: string;
  /** Lines of the postal address, in order. Empty when the firm publishes none. */
  address: readonly string[];
  /** Shown in place of an address when there is no street address to give. */
  note?: string;
  /** E.164. Omitted where the firm publishes no line for that office. */
  phone?: string;
  /** Only Bengaluru has a verified listing worth linking. */
  mapsUrl?: string;
  /** Marks the office a reader should default to. */
  head?: boolean;
};

export const offices: readonly Office[] = [
  {
    city: "Bengaluru",
    kind: "Head office",
    address: [
      "307, 1st Floor, 14th Main Road",
      "RMV Extension, Sadashivanagar",
      "Bangalore 560080, India",
    ],
    phone: "+919740540239",
    mapsUrl: "https://maps.app.goo.gl/djf1imNEaAoifZmd9",
    head: true,
  },
  {
    city: "Chennai",
    kind: "India",
    address: [],
    note: "Serving clients across Tamil Nadu, by appointment.",
  },
  {
    city: "Singapore",
    kind: "International office",
    address: ["10 Jalan Besar, 12th Floor", "#12-11 Sim Lim Towers", "Singapore 208787"],
    phone: "+6584083838",
  },
] as const;

export const headOffice = offices.find((o) => o.head) ?? offices[0];
