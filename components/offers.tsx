"use client";

import { useLanguage } from "@/lib/language-context";
import { BOOKING_URL, identity, offers, ui } from "@/lib/content";
import { Section, SectionHeading } from "./primitives";

/** What a client can buy, quoted per client, with one call to action. */
export function Offers() {
  const { tr } = useLanguage();
  const href = BOOKING_URL || `mailto:${identity.email}`;

  return (
    <Section id="offers" bleed="border-t border-rule">
      <SectionHeading index={tr(ui.eyebrows.offers)} title={tr(offers.title)} lede={tr(offers.lede)} />

      <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] gap-4">
        {offers.items.map((offer, i) => (
          <li
            key={offer.id}
            className="flex flex-col gap-3 rounded-2xl border border-t-[3px] border-rule border-t-signal bg-paper p-6 sm:p-7"
          >
            <p className="tnum font-mono text-[0.8125rem] text-signal-ink">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="semi-wide text-[1.375rem] leading-snug font-bold text-balance">{tr(offer.name)}</h3>
            <p className="text-base leading-relaxed text-ink-soft">{tr(offer.body)}</p>
            <dl className="mt-auto grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 border-t border-rule pt-4 text-sm">
              <dt className="font-mono text-ink-soft">{tr(offers.priceLabel)}</dt>
              <dd className="font-semibold text-ink">{tr(offer.price)}</dd>
              <dt className="font-mono text-ink-soft">{tr(offers.timingLabel)}</dt>
              <dd className="text-ink">{tr(offer.timing)}</dd>
            </dl>
          </li>
        ))}
      </ul>

      <a
        href={href}
        target={BOOKING_URL ? "_blank" : undefined}
        rel={BOOKING_URL ? "noopener noreferrer" : undefined}
        className="mt-10 inline-flex min-h-12 items-center rounded-xl bg-signal px-6 font-semibold text-white transition-colors duration-200 hover:bg-ink"
      >
        {tr(offers.cta)}
      </a>
    </Section>
  );
}
