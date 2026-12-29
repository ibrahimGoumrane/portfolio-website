"use client";

import { useState } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { contact, education, hero, identity, recognition, roles, stackGroups, ui } from "@/lib/content";
import { DomainTag, Section, SectionHeading } from "./primitives";

/** How many roles show before "Show all". */
const FIRST_ROLES = 6;

/** Who I am, how I trained, what I use, and where I have worked. */
export function About() {
  const { tr } = useLanguage();
  const [allRoles, setAllRoles] = useState(false);

  return (
    <Section id="about" bleed="border-t border-rule">
      <SectionHeading index={tr(ui.eyebrows.about)} title={tr(ui.sections.about)} />

      <div className="flex flex-wrap gap-x-12 gap-y-14">
        {/* Left: portrait, education, languages, toolbox */}
        <div className="flex min-w-0 flex-[1_1_20rem] flex-col gap-8">
          <div className="flex items-center gap-4">
            <div className="relative size-24 shrink-0 overflow-hidden rounded-[20px] border-2 border-signal bg-paper">
              <Image
                src="/portrait-square.jpg"
                alt={tr(hero.portraitAlt)}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div>
              <p className="semi-wide text-xl font-bold">{identity.name}</p>
              <p className="text-[0.95rem] text-ink-soft">{tr(identity.location)}</p>
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[0.8125rem] text-ink-soft uppercase">{tr(ui.sections.education)}</h3>
            <ul className="space-y-4">
              {education.map((entry) => (
                <li key={entry.id} className="rounded-2xl border border-rule bg-paper p-5">
                  <p className="font-semibold">
                    {entry.school} <span className="font-mono text-xs font-normal text-ink-soft">{tr(entry.period)}</span>
                  </p>
                  <p className="text-sm text-ink-soft">{tr(entry.schoolFull)}</p>
                  <p className="mt-2 text-sm">{tr(entry.degree)}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">{tr(entry.detail)}</p>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[0.8125rem] text-ink-soft uppercase">{tr(ui.recognitionLabel)}</h3>
            <ul className="space-y-2">
              {recognition.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm leading-relaxed">
                  <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-sm bg-signal" />
                  {tr(item)}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-3 font-mono text-[0.8125rem] text-ink-soft uppercase">{tr(ui.languagesLabel)}</h3>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-[0.95rem]">
              {contact.languages.map((lang, i) => (
                <div key={i} className="contents">
                  <dt className="font-medium">{tr(lang.name)}</dt>
                  <dd className="text-ink-soft">{tr(lang.level)}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div id="toolbox" className="scroll-mt-20">
            <h3 className="mb-1 font-mono text-[0.8125rem] text-ink-soft uppercase">{tr(ui.sections.toolboxShort)}</h3>
            <p className="mb-3 text-sm text-ink-soft">{tr(ui.sections.toolboxLede)}</p>
            <dl className="space-y-2.5">
              {stackGroups.map((group) => (
                <div key={group.id} className="text-[0.95rem] leading-relaxed">
                  <dt className="inline font-semibold">{tr(group.label)}: </dt>
                  <dd className="inline text-ink-soft">{group.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Right: experience */}
        <div id="experience" className="min-w-0 flex-[2_1_32rem] scroll-mt-20">
          <h3 className="mb-1 font-mono text-[0.8125rem] text-ink-soft uppercase">{tr(ui.sections.experience)}</h3>
          <p className="mb-4 text-sm text-ink-soft">{tr(ui.sections.experienceLede)}</p>
          <ol className="border-t border-rule">
            {roles.map((role, i) => (
              <li
                key={role.id}
                hidden={!allRoles && i >= FIRST_ROLES}
                className="grid gap-x-6 gap-y-2 border-b border-rule py-5 md:grid-cols-[11rem_1fr]"
              >
                <p
                  className={cn(
                    "tnum font-mono text-[0.8125rem]",
                    role.current ? "text-product" : "text-ink-soft"
                  )}
                >
                  {tr(role.period)}
                  {role.current && <span className="mt-1 block font-semibold">● {tr(ui.current)}</span>}
                </p>
                <div className="min-w-0">
                  <h4 className="semi-wide text-lg leading-snug font-bold">
                    {tr(role.title)} <span className="font-normal text-ink-soft">·</span> {tr(role.org)}
                  </h4>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <DomainTag domain={role.domain} />
                    <span className="text-xs text-ink-soft">{tr(role.kind)}</span>
                  </div>
                  <p className="mt-2.5 max-w-[72ch] text-sm leading-relaxed">{tr(role.summary)}</p>
                  <p className="mt-2 font-mono text-xs text-ink-soft">
                    <span className="sr-only">{tr(ui.stackLabel)}: </span>
                    {role.stack.join(" · ")}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          {roles.length > FIRST_ROLES && (
            <button
              type="button"
              onClick={() => setAllRoles((v) => !v)}
              aria-expanded={allRoles}
              className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[10px] border border-rule px-5 text-sm font-semibold transition-colors duration-200 hover:border-ink [touch-action:manipulation]"
            >
              {allRoles ? <Minus className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
              {allRoles ? tr(ui.showFewerRoles) : tr(ui.showAllRoles).replace("{n}", String(roles.length))}
            </button>
          )}
        </div>
      </div>
    </Section>
  );
}
