/**
 * The people.
 *
 * Roles and biographies for Shabari, Vinay and Akshay are taken from the
 * firm's own director-profile deck (November 2026), which is the material the
 * practice is now putting in front of the Singapore market. That deck titles
 * all three "Director", and at the time Vinay "Managing Director, TaxWise
 * India & Singapore" — so those titles are used here in place of the bare
 * "Partner" the site carried before. It does not cover Vagdev, whose entry is
 * unchanged, and Pavan Joshi was added separately.
 *
 * Singapore leadership changed in November 2026, on the firm's instruction:
 * Rajesh V Honnur leads the Singapore operations, and Vinay is an adviser to
 * the Singapore entity rather than its Managing Director. His standing in the
 * Indian firm is untouched, which is why his role line now names both.
 *
 * Qualifications are reproduced exactly as the firm states them: "Chartered
 * Accountant" and "Associate Chartered Accountant" are not interchangeable,
 * and neither is FCA. Vinay's is deliberately left at Associate Chartered
 * Accountant: the firm corrected the site to that earlier, and the newer deck
 * says plain "Chartered Accountant". A professional qualification is not
 * something to upgrade on the strength of a slide, so the recorded correction
 * stands until the firm says otherwise.
 *
 * The practice itself remains a partnership — see `firm.constitution`.
 */

export type Member = {
  name: string;
  /** As the firm titles them. */
  role: string;
  /** As the firm states it. Not embellished. Omitted where none is published. */
  credential?: string;
  /** The disciplines this person actually works in. */
  focus: string;
  bio: string;
  /**
   * 448×448 portrait in /public/team. Optional: a new joiner is on the page
   * before the shoot, and `Team` falls back to a monogram rather than a
   * broken image or a stock silhouette.
   */
  photo?: string;
};

export const team: readonly Member[] = [
  {
    name: "Shabari K J",
    role: "Director",
    credential: "M.Com",
    focus: "Operations · Human resources · Finance",
    bio: "Twenty years of professional experience across operational management, human resources and finance. Shabari oversees the functions that keep an engagement moving to schedule, and the practice running behind it — the discipline behind a record of not one statutory deadline missed.",
    photo: "/team/shabari-kj.webp",
  },
  {
    name: "Vinay Karlagere",
    role: "Managing Director, India · Advisor, Singapore",
    credential: "Associate Chartered Accountant",
    focus: "Income tax · Statutory and internal audit · Private equity",
    bio: "Advises on income tax, audit and financial advisory, and holds a postgraduate degree in Investment and Risk Finance from the University of Westminster, London. Gained private equity exposure with J.P. Morgan on evaluation, financial analysis and compliance work. Advises the Singapore entity on the firm's cross-border practice.",
    photo: "/team/vinay-karlagere.webp",
  },
  {
    name: "Akshay R. Jain",
    role: "Director",
    credential: "Associate Chartered Accountant",
    focus: "Tax audit · Accounting · Company law",
    bio: "Substantial experience in taxation, audit and accounting, gained at Big Four firms and multinational corporations. Advises companies, LLPs, partnership firms, trusts and individuals on income tax, statutory and internal audit, and company law compliance.",
    photo: "/team/akshay-r-jain.webp",
  },
  {
    // Title not published — the firm's wording is that he "leads the
    // Singapore operations", so the function is named and the biography
    // carries the rest. No qualification was supplied, so none is shown.
    //
    // The biography is his own approved copy, used verbatim at his request,
    // which is why it sets a figure as "25" where the other entries spell
    // numbers out. His wording beats the house style on his own profile.
    name: "Rajesh V Honnur",
    role: "Singapore Operations",
    focus: "Business engagement · Digital transformation · SAP · Supply chain",
    bio: "Brings over 25 years of corporate leadership experience across business engagement, digital transformation, SAP implementation, and supply chain management within the manufacturing, FMCG, and agriculture sectors. Previously spearheaded regional payment operations across APAC and supported global Centre of Excellence (CoE) functions. Currently leads TaxWise's Singapore operations, driving international expansion, finance transformation, corporate governance, and cross-border advisory.",
    photo: "/team/rajesh-v-honnur.webp",
  },
  {
    name: "Vagdev M R",
    role: "Partner",
    credential: "Finance and accounts",
    focus: "Income tax · GST · TDS compliance",
    bio: "Over five years across income tax, GST and TDS compliance. His work on TDS covers accurate deduction and remittance within the statutory window — the obligation that accrues interest fastest when missed — alongside experience on the operational side.",
    photo: "/team/vagdev-mr.webp",
  },
  {
    // No credential and no portrait published yet. Both are left out rather
    // than guessed at; the biography describes the practice he works in,
    // which the firm has published, and claims nothing personal beyond it.
    name: "Pavan Joshi",
    role: "Investment & Risk Advisory",
    focus: "Portfolio structuring · Risk assessment · Investment analysis",
    bio: "Works across the firm's investment and risk advisory practice — structuring holdings toward steady, income-oriented returns, reviewing existing portfolios for risk concentration and tax efficiency, and the financial analysis behind an investment decision.",
  },
] as const;

export const teamIntro = {
  label: "The team",
  headline: "The people who will hold your file.",
  standfirst:
    "The person you meet is the person on your file. These are the directors and specialists who run the practice across Bengaluru, Chennai and Singapore — their qualifications, and the areas each one handles.",
} as const;
