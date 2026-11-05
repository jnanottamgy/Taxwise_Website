import type { Metadata } from "next";
import { culture, principles, gallery } from "@/lib/culture";
import { firm } from "@/lib/content";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { Container } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import LightCard from "@/components/LightCard";
import CultureGallery from "@/components/CultureGallery";

const description =
  "Inside TaxWise — how a practice of thirty-odd people across Bengaluru, Chennai and Singapore actually works, and the things it has been through together.";

export const metadata: Metadata = {
  title: "Culture",
  description,
  alternates: { canonical: "/culture" },
  openGraph: { title: `Culture — ${firm.name}`, description, url: `${firm.url}/culture` },
};

export default function CulturePage() {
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
                  {culture.label}
                </p>
              </div>
              <div className="lg:border-l lg:border-paper-12 lg:pl-[clamp(2rem,5vw,5rem)]">
                <SplitHeading
                  as="h1"
                  delay={0.08}
                  step={0.055}
                  text={culture.headline}
                  className="max-w-[16ch] font-display text-[clamp(2.75rem,8vw,6rem)] leading-[0.94] tracking-[-0.03em] text-paper"
                />
                <Reveal delay={0.22} className="mt-10">
                  <p className="max-w-[56ch] text-[clamp(1.0625rem,1.5vw,1.25rem)] leading-[1.65] text-paper-80">
                    {culture.standfirst}
                  </p>
                </Reveal>
              </div>
            </div>
          </Container>
        </header>

        {/* ── How we work ──────────────────────────────────────────── */}
        <section
          aria-labelledby="principles-heading"
          className="border-b border-paper-12 py-[var(--spacing-section)]"
        >
          <Container>
            <h2
              id="principles-heading"
              className="label flex items-center gap-3"
            >
              <span aria-hidden="true" className="inline-block h-px w-6 shrink-0 bg-gold" />
              How we work
            </h2>
            <div className="mt-16 grid gap-px bg-paper-12 lg:grid-cols-3">
              {principles.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.07} as="div" className="h-full">
                  <LightCard className="flex h-full flex-col gap-6 bg-ink p-8 hover:bg-ink-2/40 sm:p-10">
                    <p className="font-mono text-[0.625rem] uppercase tracking-[0.18em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-display text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.15] text-paper">
                      {p.title}
                    </h3>
                    <p className="text-[0.9375rem] leading-[1.75] text-paper-80">{p.body}</p>
                  </LightCard>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>

        {/* ── The album ────────────────────────────────────────────── */}
        <CultureGallery photos={gallery} />
      </main>
      <Footer />
    </>
  );
}
