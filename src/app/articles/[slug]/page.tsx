import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allArticles, getArticle, formatDate } from "@/lib/articles";
import { firm } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Container } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";

export function generateStaticParams() {
  return allArticles().map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};

  const url = `${firm.url}/articles/${article.slug}`;
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/articles/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      url,
      type: "article",
      publishedTime: article.date,
    },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    author: { "@type": article.author ? "Person" : "Organization", name: article.author ?? firm.name },
    publisher: { "@type": "Organization", name: firm.name, url: firm.url },
    mainEntityOfPage: `${firm.url}/articles/${article.slug}`,
  };

  return (
    <>
      <Nav />
      <main id="main">
        <article>
          {/* ── Masthead ───────────────────────────────────────────── */}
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
                  <Link
                    href="/articles"
                    className="label flex items-center gap-3 transition-colors duration-300 hover:text-gold-lit"
                  >
                    <span aria-hidden="true" className="inline-block h-px w-6 shrink-0 bg-gold" />
                    Articles
                  </Link>
                </div>
                <div className="lg:border-l lg:border-paper-12 lg:pl-[clamp(2rem,5vw,5rem)]">
                  <SplitHeading
                    as="h1"
                    delay={0.08}
                    step={0.05}
                    text={article.title}
                    className="max-w-[18ch] font-display text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] tracking-[-0.028em] text-paper"
                  />
                  <Reveal delay={0.22} className="mt-9">
                    <p className="tabular font-mono text-[0.6875rem] uppercase tracking-[0.16em] text-mist">
                      <time dateTime={article.date}>{formatDate(article.date)}</time>
                      {article.author ? (
                        <>
                          <span aria-hidden="true"> · </span>
                          {article.author}
                        </>
                      ) : null}
                      <span aria-hidden="true"> · </span>
                      {article.readingTime} min read
                    </p>
                  </Reveal>
                </div>
              </div>
            </Container>
          </header>

          {/* ── Body ───────────────────────────────────────────────── */}
          <div className="py-[var(--spacing-section)]">
            <Container>
              <div className="grid gap-x-[clamp(2rem,5vw,5rem)] gap-y-10 grid-cols-[minmax(0,1fr)] lg:grid-cols-[13rem_minmax(0,1fr)]">
                <div className="lg:sticky lg:top-32 lg:self-start">
                  <p className="max-w-[22ch] text-sm leading-relaxed text-paper-64">
                    {article.excerpt}
                  </p>
                </div>
                <div className="lg:border-l lg:border-paper-12 lg:pl-[clamp(2rem,5vw,5rem)]">
                  <Reveal>
                    {/* Sanitised at build time by the shared pipeline in
                        lib/markdown.ts — nothing in it can put a script on
                        the page. */}
                    <div data-article dangerouslySetInnerHTML={{ __html: article.html }} />
                  </Reveal>

                  <Reveal delay={0.1}>
                    <Link
                      href="/articles"
                      className="btn-sheen mt-16 inline-flex items-center gap-3 rounded-full border border-paper-12 px-7 py-3.5 font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-paper transition duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-gold hover:text-gold-lit"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-3.5 w-3.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.25"
                      >
                        <path d="M14 8H3M7 4L3 8l4 4" strokeLinecap="square" />
                      </svg>
                      All articles
                    </Link>
                  </Reveal>
                </div>
              </div>
            </Container>
          </div>
        </article>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
