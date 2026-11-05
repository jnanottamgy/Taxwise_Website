import type { Photo } from "@/lib/culture";
import { Container } from "./Section";
import { Reveal } from "./Reveal";

/**
 * The album.
 *
 * Photographs from the practice — outings, offices, the things a firm
 * accumulates. The grid is deliberately uneven: the first frame runs two
 * columns wide on a large screen so the wall reads as an album rather than a
 * product grid, and every frame after it falls into the three-column rhythm
 * the rest of the site uses.
 *
 * Until the firm supplies photographs the section still renders, carrying the
 * surveyor's mark the location panel uses and a single line of copy. An empty
 * grid of grey rectangles would read as broken images; one composed panel
 * reads as a section waiting for its content, which is what it is. Adding a
 * photograph is documented at the top of `src/lib/culture.ts`.
 */
export default function CultureGallery({ photos }: { photos: readonly Photo[] }) {
  return (
    <section aria-labelledby="album-heading" className="py-[var(--spacing-section)]">
      <Container>
        <h2 id="album-heading" className="label flex items-center gap-3">
          <span aria-hidden="true" className="inline-block h-px w-6 shrink-0 bg-gold" />
          The album
        </h2>

        {photos.length === 0 ? (
          <Reveal delay={0.08}>
            <div className="ledger-ground mt-16 flex flex-col items-center justify-center gap-6 border border-paper-12 bg-ink px-8 py-24">
              {/* The same surveyor's mark the location panel uses before the
                  map loads — the site's standing symbol for "something goes
                  here, and it has not been requested yet". */}
              <span aria-hidden="true" className="relative block h-12 w-12">
                <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gold/45" />
                <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gold/45" />
                <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
              </span>
              <p className="max-w-[34ch] text-center text-[0.9375rem] leading-[1.7] text-paper-80">
                Photographs from the practice are being gathered and will appear here.
              </p>
            </div>
          </Reveal>
        ) : (
          <ul className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {photos.map((photo, i) => (
              <Reveal
                key={photo.src}
                delay={(i % 3) * 0.07}
                as="li"
                className={`group flex flex-col ${i === 0 ? "lg:col-span-2" : ""}`}
              >
                <span className="relative block overflow-hidden border border-paper-12">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className={`w-full object-cover transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
                      i === 0 ? "aspect-[16/9]" : "aspect-[4/3]"
                    }`}
                  />
                  {/* The portraits elsewhere on the site are vignetted into the
                      page ground; these get the same treatment so a bright
                      snapshot does not punch a hole in a dark page. */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "radial-gradient(circle at 50% 45%, transparent 55%, rgba(14,27,47,0.28) 85%, rgba(14,27,47,0.5) 100%)",
                    }}
                  />
                </span>
                <p className="mt-5 flex items-baseline gap-3 text-[0.9375rem] leading-[1.6] text-paper-80">
                  {photo.year ? (
                    <span className="tabular shrink-0 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-gold">
                      {photo.year}
                    </span>
                  ) : null}
                  {photo.caption}
                </p>
              </Reveal>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}
