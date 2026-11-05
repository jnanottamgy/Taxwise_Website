import type { Photo } from "@/lib/culture";
import { album } from "@/lib/culture";
import { Container } from "./Section";
import { Reveal } from "./Reveal";

/**
 * The album.
 *
 * A lead frame across the full width, then the rest as a masonry wall. The
 * wall is CSS multi-column rather than a grid on purpose: the set mixes
 * portrait and landscape, and a grid would have to force one aspect on both
 * and crop half the people out of the upright frames. Columns let every
 * photograph keep its own proportions.
 *
 * `break-inside: avoid` is what stops a column splitting a photograph across
 * its boundary — without it the browser will happily cut one in half.
 *
 * Until the firm supplies photographs the section still renders, carrying the
 * surveyor's mark the location panel uses. An empty grid of grey rectangles
 * would read as broken images; one composed panel reads as a section waiting
 * for its content. Adding a photograph is documented at the top of
 * `src/lib/culture.ts`.
 */
function Frame({ photo, priority = false }: { photo: Photo; priority?: boolean }) {
  return (
    <figure className="group">
      <span className="relative block overflow-hidden border border-paper-12">
        <img
          src={photo.src}
          alt={photo.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="w-full transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
        {/* The portraits elsewhere on the site are vignetted into the page
            ground; these get the same treatment so a bright snapshot does not
            punch a hole in a dark page. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, transparent 55%, rgba(14,27,47,0.26) 85%, rgba(14,27,47,0.48) 100%)",
          }}
        />
      </span>
      <figcaption className="mt-4 flex items-baseline gap-3 text-[0.9375rem] leading-[1.6] text-paper-80">
        {photo.year ? (
          <span className="tabular shrink-0 font-mono text-[0.625rem] uppercase tracking-[0.16em] text-gold">
            {photo.year}
          </span>
        ) : null}
        {photo.caption}
      </figcaption>
    </figure>
  );
}

export default function CultureGallery({ photos }: { photos: readonly Photo[] }) {
  const [lead, ...rest] = photos;

  return (
    <section aria-labelledby="album-heading" className="py-[var(--spacing-section)]">
      <Container>
        <h2 id="album-heading" className="label flex items-center gap-3">
          <span aria-hidden="true" className="inline-block h-px w-6 shrink-0 bg-gold" />
          {album.heading}
        </h2>

        {photos.length === 0 ? (
          <Reveal delay={0.08}>
            <div className="ledger-ground mt-16 flex flex-col items-center justify-center gap-6 border border-paper-12 bg-ink px-8 py-24">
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
          <>
            <Reveal delay={0.08} className="mt-8">
              <p className="max-w-[52ch] text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.65] text-paper-80">
                {album.standfirst}
              </p>
            </Reveal>

            <Reveal delay={0.14} className="mt-16">
              <Frame photo={lead} priority />
            </Reveal>

            {rest.length > 0 ? (
              <div className="mt-14 gap-x-8 [column-fill:_balance] sm:columns-2 lg:columns-3">
                {rest.map((photo, i) => (
                  <Reveal
                    key={photo.src}
                    delay={(i % 3) * 0.06}
                    className="mb-14 block break-inside-avoid"
                  >
                    <Frame photo={photo} />
                  </Reveal>
                ))}
              </div>
            ) : null}
          </>
        )}
      </Container>
    </section>
  );
}
