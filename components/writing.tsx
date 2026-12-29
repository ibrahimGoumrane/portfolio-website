"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { ui } from "@/lib/content";
import { articles } from "@/lib/articles";
import { articlePath } from "@/lib/routes";
import { Section, SectionHeading } from "./primitives";

/** Technical write-ups, newest first. */
export function Writing() {
  const { language, tr } = useLanguage();
  const list = [...articles].sort((a, b) => b.published.localeCompare(a.published));

  return (
    <Section id="writing" bleed="border-t border-rule">
      <SectionHeading
        index={tr(ui.eyebrows.writing)}
        title={tr(ui.sections.writing)}
        lede={tr(ui.sections.writingLede)}
      />
      <ul className="space-y-4">
        {list.map((article) => (
          <li key={article.slug}>
            <Link
              href={articlePath(language, article.slug)}
              className="group flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-[18px] border border-rule bg-paper p-6 transition-colors duration-200 hover:border-signal sm:p-7"
            >
              <span className="flex min-w-0 flex-[1_1_26rem] flex-col gap-2">
                <span className="font-mono text-[0.8125rem] text-ink-soft">
                  {tr(article.date)} · {tr(article.readingTime)}
                </span>
                <span className="semi-wide text-2xl leading-snug font-bold text-balance">{tr(article.title)}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-semibold text-signal-ink group-hover:underline">
                {tr(ui.readArticle)}
                <ArrowRight className="size-[18px]" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
