"use client";

import { useLanguage } from "@/lib/language-context";
import { testimonials, ui } from "@/lib/content";
import { Section, SectionHeading } from "./primitives";

/** Real client testimonials, side by side as equal cards. */
export function Testimonials() {
  const { language, tr } = useLanguage();

  return (
    <Section id="testimonials" bleed="border-t border-rule">
      <SectionHeading
        index={tr(ui.eyebrows.testimonials)}
        title={tr(ui.sections.testimonials)}
        lede={tr(ui.sections.testimonialsLede)}
      />

      <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,20rem),1fr))] gap-4">
        {testimonials.map((t) => (
          <figure key={t.id} className="flex flex-col rounded-2xl border border-rule bg-paper p-6 sm:p-7">
            {t.headline && (
              <p className="semi-wide text-xl leading-snug font-bold text-balance">“{tr(t.headline)}”</p>
            )}
            <blockquote className={t.headline ? "mt-4 mb-6 text-[0.95rem] leading-relaxed text-ink-soft" : "mb-6 text-[0.95rem] leading-relaxed text-ink"}>
              <p>{tr(t.quote)}</p>
            </blockquote>
            <figcaption className="mt-auto border-t border-rule pt-4 text-sm text-ink-soft">
              <span className="block font-semibold text-ink">{tr(t.source)}</span>
              {tr(t.project)} · {tr(t.date)}
              {language === "en" && <span className="block italic">{tr(ui.translatedFromFrench)}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
