"use client";

import { useLanguage } from "@/lib/language-context";
import { BOOKING_URL, identity, offers } from "@/lib/content";
import { Section, SectionHeading } from "./primitives";

/** What a client can buy, quoted per client, with one call to action. */
export function Offers() {
  const { tr } = useLanguage();
  const href = BOOKING_URL || `mailto:${identity.email}`;

  return (
    <Section id="offers" bleed="border-t border-rule">
      <SectionHeading title={tr(offers.title)} lede={tr(offers.lede)} />

      <ul className="grid gap-5 md:grid-cols-3">
        {offers.items.map((offer) => (
          <li key={offer.id} className="flex flex-col rounded-2xl border border-rule bg-paper p-6 sm:p-8">
            <h3 className="semi-wide text-xl leading-snug font-extrabold text-balance">{tr(offer.name)}</h3>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">{tr(offer.body)}</p>
            <dl className="mt-auto space-y-3 pt-6 text-sm">
              <div>
                <dt className="font-mono text-xs text-ink-soft">{tr(offers.priceLabel)}</dt>
                <dd className="font-bold text-ink">{tr(offer.price)}</dd>
              </div>
              <div>
                <dt className="font-mono text-xs text-ink-soft">{tr(offers.timingLabel)}</dt>
                <dd className="text-ink">{tr(offer.timing)}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>

      <a
        href={href}
        target={BOOKING_URL ? "_blank" : undefined}
        rel={BOOKING_URL ? "noopener noreferrer" : undefined}
        className="mt-10 inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm font-bold text-white hover:opacity-90"
      >
        {tr(offers.cta)}
      </a>
    </Section>
  );
}
