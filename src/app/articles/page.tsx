import type { Metadata } from "next";
import Link from "next/link";
import { allArticles, formatDate } from "@/lib/articles";
import { firm } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Container } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";

const description =
  "The TaxWise newsletter — short dispatches on what the practice is doing and what has changed, for clients in India and Singapore.";

export const metadata: Metadata = {
  title: "Articles",
  description,
  alternates: { canonical: "/articles" },
  openGraph: { title: `Articles — ${firm.name}`, description, url: `${firm.url}/articles` },
};

/**
 * The newsletter index.
 *
 * A running list rather than a card grid: these are dispatches read in order,
 * newest at the top, and a list makes the chronology the structure. The
 * insights index earns its grid because a reader goes there to find one piece
 * on one topic; nobody browses a newsletter by subject.
 */
export default function ArticlesPage() {
  const articles = allArticles();

  return (
    <>
      <Nav />
      <main id="main">
        {/* ── Masthead ─────────────────────────────────────────────── */}
        <header className="ledger-ground relative isolate overflow-hidden border-b border-paper-12 pt-40 pb-16 lg:pt-48 lg:pb-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(90% 70% at 20% 0%, rgba(34,50,80,0.7), transparent 65%), radial-gradient(120% 90% at 50% 50%, transparent 40%, rgba(14,27,47,0.9) 100%)",
            }}
          />
          <Container>
            <div className="grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 grid-cols-[minmax(0,1fr)] lg:grid-cols-[13rem_minmax(0,1fr)]">
              <div>
                <p className="label flex items-center gap-3">
                  <span aria-hidden="true" className="inline-block h-px w-6 shrink-0 bg-gold" />
                  Articles
                </p>
              </div>
              <div className="lg:border-l lg:border-paper-12 lg:pl-[clamp(2rem,5vw,5rem)]">
                <SplitHeading
                  as="h1"
                  delay={0.08}
                  step={0.055}
                  text="What the practice is up to."
                  className="max-w-[16ch] font-display text-[clamp(2.75rem,8vw,6rem)] leading-[0.94] tracking-[-0.03em] text-paper"
                />
                <Reveal delay={0.22} className="mt-10">
                  <p className="max-w-[56ch] text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.65] text-paper-80">
                    Short dispatches — an office opening, a rule that moved, something worth
                    knowing this month. For the longer technical pieces, see{" "}
                    <Link
                      href="/insights"
                      className="underline decoration-gold/50 underline-offset-4 transition-colors duration-300 hover:text-gold-lit"
                    >
                      Insights
                    </Link>
                    .
                  </p>
                </Reveal>
              </div>
            </div>
          </Container>
        </header>

        {/* ── The list ─────────────────────────────────────────────── */}
        <section aria-labelledby="list-heading" className="py-[var(--spacing-section)]">
          <Container>
            <h2 id="list-heading" className="sr-only">
              All articles
            </h2>

            {articles.length === 0 ? (
              <p className="text-[0.9375rem] leading-[1.7] text-paper-80">
                Nothing published yet.
              </p>
            ) : (
              <ul>
                {articles.map((article, i) => (
                  <Reveal key={article.slug} delay={(i % 4) * 0.06} as="li">
                    <Link
                      href={`/articles/${article.slug}`}
                      className="group grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-4 border-t border-paper-12 py-10 transition-colors duration-500 hover:bg-paper-06 lg:grid-cols-[13rem_minmax(0,1fr)]"
                    >
                      <p className="tabular font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-mist">
                        <time dateTime={article.date}>{formatDate(article.date)}</time>
                      </p>
                      <div>
                        <h3 className="font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.1] text-paper transition-colors duration-500 group-hover:text-gold-lit">
                          {article.title}
                        </h3>
                        <p className="mt-4 max-w-[60ch] text-[0.9375rem] leading-[1.75] text-paper-80">
                          {article.excerpt}
                        </p>
                        <p className="mt-5 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-paper-64">
                          {article.author ? `${article.author} · ` : ""}
                          {article.readingTime} min read
                        </p>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </ul>
            )}
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
