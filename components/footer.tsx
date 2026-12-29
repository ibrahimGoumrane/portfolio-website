"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/lib/language-context";
import { BOOKING_URL, contact, identity, ui } from "@/lib/content";

/** Contact panel and footer bar, shared by every page (anchor: #contact). */
export function Footer() {
  const { tr } = useLanguage();
  const year = 2026;
  const callHref = BOOKING_URL || `mailto:${identity.email}`;

  const rows = [
    { label: tr(ui.contactRows.email), value: identity.email, href: `mailto:${identity.email}` },
    { label: tr(ui.contactRows.phone), value: identity.phone, href: identity.phoneHref },
    { label: "LinkedIn", value: "ibrahim-goumrane", href: identity.linkedin, external: true },
    { label: "GitHub", value: "ibrahimGoumrane", href: identity.github, external: true },
  ];

  return (
    <footer id="contact" className="scroll-mt-20 border-t border-rule">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-8 md:py-24 lg:px-10">
        <div className="brackets flex flex-wrap items-end gap-10 rounded-3xl border border-rule bg-paper p-7 sm:p-10 lg:p-14">
          <div className="flex min-w-0 flex-[1_1_28rem] flex-col gap-4">
            <p className="eyebrow uppercase">{tr(ui.eyebrows.contact)}</p>
            <h2 className="wide max-w-[20ch] text-[2rem] leading-[1.08] text-balance sm:text-5xl">
              {tr(contact.title)}
            </h2>
            <p className="max-w-[58ch] text-base leading-relaxed text-ink-soft sm:text-[1.0625rem]">
              {tr(contact.body)}
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a
                href={callHref}
                {...(BOOKING_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex min-h-12 items-center rounded-xl bg-signal px-5 font-semibold text-white transition-colors duration-200 hover:bg-ink"
              >
                {tr(ui.bookCall)}
              </a>
              <a
                href={`mailto:${identity.email}`}
                className="inline-flex min-h-12 items-center gap-2.5 rounded-xl border-[1.5px] border-ink bg-canvas px-5 font-semibold text-ink transition-colors duration-200 hover:bg-stone-tint"
              >
                <Mail className="size-[18px]" aria-hidden="true" />
                {tr(ui.emailMe)}
              </a>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_18rem] flex-col gap-8">
            <ul className="text-[0.95rem]">
              {rows.map((row) => (
                <li key={row.label}>
                  <a
                    href={row.href}
                    {...(row.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex min-h-11 items-center justify-between gap-3 border-b border-rule py-2 underline-offset-4 hover:underline"
                  >
                    <span className="font-mono text-[0.8125rem] text-ink-soft uppercase">{row.label}</span>
                    <span className="tnum min-w-0 truncate">{row.value}</span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={identity.cv}
                  download="Ibrahim_Goumrane_CV.pdf"
                  className="flex min-h-11 items-center justify-between gap-3 py-2 underline-offset-4 hover:underline"
                >
                  <span className="font-mono text-[0.8125rem] text-ink-soft uppercase">{tr(ui.contactRows.cv)}</span>
                  <span>{tr(ui.downloadCvLong)}</span>
                </a>
              </li>
            </ul>

            <div>
              <h3 className="mb-2.5 font-mono text-[0.8125rem] text-ink-soft uppercase">
                {tr(ui.availableForLabel)}
              </h3>
              <ul className="space-y-1.5 text-sm">
                {contact.availableFor.map((item, i) => (
                  <li key={i} className="flex gap-2.5">
                    <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-sm bg-signal" />
                    {tr(item)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-6 border-t border-rule pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-ink-soft">
            © {year} {identity.name}. {tr(ui.footerRights)}{" "}
            <span className="block sm:inline">{tr(ui.builtWith)}</span>
          </p>
          <div className="flex gap-2">
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid size-11 place-items-center rounded-[10px] border border-rule text-ink transition-colors duration-200 hover:border-ink"
            >
              <Github className="size-5" aria-hidden="true" />
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid size-11 place-items-center rounded-[10px] border border-rule text-ink transition-colors duration-200 hover:border-ink"
            >
              <Linkedin className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
