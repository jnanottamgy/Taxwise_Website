import { team, teamIntro } from "@/lib/team";
import { Container, Label } from "./Section";
import { Reveal } from "./Reveal";
import SplitHeading from "./SplitHeading";

/**
 * The team.
 *
 * This is the one section that steps outside the page's marginal-label spine
 * and runs the full width of the container. Four people read as a line-up, and
 * a line-up wants room — squeezed into the narrow column they stack into
 * something you scroll past. It also gives the page a change of pace at the
 * point where it stops describing the practice and starts introducing it.
 *
 * Portraits are circular. The sources were shot on unrelated backgrounds, and
 * a circle crops tight to the face and throws away the corners, which is where
 * most of that variation lived. Someone who has joined before the shoot gets a
 * monogram in the same frame — a drawn initial is honestly "no photograph
 * yet", where a stock silhouette pretends to be one.
 *
 * Three across rather than four: at five people a four-column row leaves one
 * orphan, and five across squeezes each biography to about twenty-five
 * characters a line.
 */

/** "Shabari K J" becomes SK, "Pavan Joshi" becomes PJ. */
function initials(name: string) {
  const parts = name.split(/\s+/).filter((w) => /^[A-Za-z]/.test(w));
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase();
}
export default function Team() {
  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="border-t border-paper-12 py-[var(--spacing-section)]"
    >
      <Container>
        <Reveal>
          <Label>{teamIntro.label}</Label>
        </Reveal>
        <SplitHeading
          id="team-heading"
          text={teamIntro.headline}
          className="mt-8 max-w-[20ch] font-display text-[clamp(2.25rem,5.5vw,4.25rem)] leading-[0.98] tracking-[-0.025em] text-paper"
        />
        <Reveal delay={0.12} className="mt-8">
          <p className="max-w-[52ch] text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.65] text-paper-80">
            {teamIntro.standfirst}
          </p>
        </Reveal>

        <ul className="mt-24 grid gap-x-12 gap-y-20 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member, i) => (
            <Reveal key={member.name} delay={(i % 3) * 0.07} as="li" className="group flex flex-col">
              {/* The four sources were shot on four unrelated backgrounds —
                  one outdoors in daylight, three against studio white — and in
                  a row of four that mismatch is the first thing you see. The
                  crop threw away the corners; a vignette over the outer third
                  of the circle takes the rest, settling every background into
                  the page ground without touching a face or shifting a skin
                  tone. It sits on the wrapper, so it scales with the portrait
                  on hover instead of sliding out from under it. */}
              <span className="relative block h-[9.5rem] w-[9.5rem] shrink-0 overflow-hidden rounded-full shadow-[0_0_0_1px_rgba(245,244,242,0.14)] transition duration-600 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045] group-hover:shadow-[0_0_0_1px_rgba(201,168,76,0.55),0_18px_50px_-20px_rgba(0,0,0,0.7)]">
                {member.photo ? (
                  <img
                    src={member.photo}
                    alt={member.name}
                    width={448}
                    height={448}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span
                    className="ledger-ground flex h-full w-full items-center justify-center bg-ink-2 font-display text-[2.75rem] leading-none text-gold"
                    aria-hidden="true"
                  >
                    {initials(member.name)}
                  </span>
                )}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 50% 46%, transparent 58%, rgba(14,27,47,0.34) 82%, rgba(14,27,47,0.62) 100%)",
                  }}
                />
              </span>

              <h3 className="mt-9 font-display text-[1.5rem] leading-none text-paper">
                {member.name}
              </h3>
              {/* Two lines' worth of space is reserved whether or not the
                  credential needs it — one of the four wraps, and without this
                  its biography starts lower than the other three and the row
                  stops lining up. 0.6875rem at 1.6 leading = 1.1rem a line.
                  Only from sm up, where there is a row to line up: in the
                  single-column stack it is an empty line under three of the
                  four names and nothing to show for it. */}
              <p className="mt-3 font-mono text-[0.6875rem] uppercase leading-[1.6] tracking-[0.16em] text-mist sm:min-h-[2.2rem]">
                <span className="text-gold">{member.role}</span>
                {member.credential ? (
                  <>
                    <span aria-hidden="true"> · </span>
                    {member.credential}
                  </>
                ) : null}
              </p>

              <p className="mt-6 mb-8 text-[0.9375rem] leading-[1.75] text-paper-80">
                {member.bio}
              </p>

              {/* Pinned to the foot so the four rules line up across the row
                  even though the biographies are different lengths — and given
                  two lines' worth of height, because one focus list wraps and
                  a taller block would otherwise start its rule higher than the
                  rest. The height is written out rather than rounded because
                  box-sizing is border-box here: it has to cover two lines
                  (2 × 1.0625rem), the top padding (1rem) and the rule (1px),
                  or the padding alone satisfies it and the rule never moves. */}
              <p className="mt-auto border-t border-paper-12 pt-4 font-mono text-[0.625rem] uppercase leading-[1.7] tracking-[0.12em] text-paper-64 sm:min-h-[calc(2*1.0625rem+1rem+1px)]">
                {member.focus}
              </p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
