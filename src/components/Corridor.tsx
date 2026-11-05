import { corridor } from "@/lib/content";
import { Section, Heading, Standfirst } from "./Section";
import { Reveal } from "./Reveal";
import LightCard from "./LightCard";

/**
 * The India–Singapore corridor.
 *
 * The section that has to earn the Singapore office. Two panels, one per
 * direction of travel, joined by a gold axis — the same hairline-and-dot
 * language the rest of the page uses for a measured quantity, here measuring
 * a route instead.
 *
 * The axis is drawn, not written: on a wide screen it runs horizontally
 * between the two panels, and below `lg` it turns through ninety degrees and
 * runs down between them, because two panels side by side become two panels
 * stacked. It is decorative, so it is hidden from the accessibility tree —
 * the direction is already stated in words in each panel's heading.
 */
function Axis({ vertical = false }: { vertical?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={
        vertical
          ? "relative mx-auto my-8 block h-16 w-px bg-gradient-to-b from-transparent via-gold/55 to-transparent lg:hidden"
          : "relative hidden h-px w-full self-center bg-gradient-to-r from-transparent via-gold/55 to-transparent lg:block"
      }
    >
      <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
    </span>
  );
}

type Direction = (typeof corridor.directions)[number];

function Panel({ direction: d, delay = 0 }: { direction: Direction; delay?: number }) {
  return (
    <Reveal delay={delay} as="div" className="h-full">
      <LightCard className="flex h-full flex-col gap-8 border border-paper-12 bg-ink p-8 hover:bg-ink-2/40 sm:p-10">
        {/* The route, set as a route: two place names and the direction of
            travel between them. */}
        <p className="flex flex-wrap items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-[0.18em]">
          <span className="text-paper">{d.from}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 8"
            className="h-2 w-6 shrink-0 text-gold"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M0 4h21M18 1l3 3-3 3" strokeLinecap="square" />
          </svg>
          <span className="text-gold">{d.to}</span>
        </p>

        <h3 className="font-display text-[clamp(1.5rem,2.2vw,1.875rem)] leading-[1.1] text-paper">
          {d.lede}
        </h3>

        <ul className="mt-auto flex flex-col">
          {d.items.map((item) => (
            <li
              key={item}
              className="flex gap-4 border-t border-paper-12 py-4 text-[0.9375rem] leading-[1.6] text-paper-80"
            >
              <span aria-hidden="true" className="mt-[0.6em] inline-block h-px w-3 shrink-0 bg-gold/70" />
              {item}
            </li>
          ))}
        </ul>
      </LightCard>
    </Reveal>
  );
}

export default function Corridor() {
  return (
    <Section
      id="corridor"
      label={corridor.label}
      labelledBy="corridor-heading"
      aside={
        <p className="max-w-[22ch] text-sm leading-relaxed text-paper-64">
          The work runs both ways, and so does the team.
        </p>
      }
    >
      <Heading id="corridor-heading">{corridor.headline}</Heading>
      <Reveal delay={0.18}>
        <Standfirst>{corridor.standfirst}</Standfirst>
      </Reveal>

      <div className="mt-20 grid items-stretch gap-0 lg:grid-cols-[minmax(0,1fr)_clamp(3rem,6vw,6rem)_minmax(0,1fr)]">
        <Panel direction={corridor.directions[0]} />
        <Axis vertical />
        <Axis />
        <Panel direction={corridor.directions[1]} delay={0.1} />
      </div>

      {/* The office's own work, under the corridor it sits on. */}
      <Reveal delay={0.12}>
        <div className="mt-20 border-t border-paper-12 pt-14">
          <h3 className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] text-paper">
            {corridor.singapore.title}
          </h3>
          <p className="mt-5 max-w-[56ch] text-[0.9375rem] leading-[1.75] text-paper-80">
            {corridor.singapore.body}
          </p>
          <ul className="mt-10 grid gap-x-12 sm:grid-cols-2">
            {corridor.singapore.items.map((item) => (
              <li
                key={item}
                className="flex gap-4 border-t border-paper-12 py-4 text-[0.9375rem] leading-[1.6] text-paper-80"
              >
                <span aria-hidden="true" className="mt-[0.6em] inline-block h-px w-3 shrink-0 bg-gold/70" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
