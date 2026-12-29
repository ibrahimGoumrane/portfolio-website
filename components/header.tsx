"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/lib/language-context";
import { BOOKING_URL, identity, ui } from "@/lib/content";
import { homePath, switchLanguagePath } from "@/lib/routes";

export function Header() {
  const { language, tr } = useLanguage();
  const pathname = usePathname() ?? homePath(language);
  const home = homePath(language);
  const onHome = pathname === home || `${pathname}/` === home;
  const otherLanguage = language === "en" ? "fr" : "en";

  // Section anchors live on the home page; the footer (#contact) is on every page.
  const navHref = (hash: string) => (onHome || hash === "#contact" ? hash : `${home}${hash}`);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently occupying the upper half of the viewport.
  useEffect(() => {
    if (!onHome) return;
    const sections = ui.nav
      .map((item) => document.querySelector<HTMLElement>(item.href))
      .filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -60% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome]);

  // Escape closes the mobile sheet and returns focus to its trigger.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-300",
        scrolled || open
          ? "border-rule bg-canvas/90 backdrop-blur-md"
          : "border-transparent bg-canvas/70 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-8 lg:px-10">
        <Link href={home} className="flex items-center gap-2.5 rounded-md">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-[10px] border-[1.5px] border-signal font-mono text-sm font-medium text-signal-ink"
          >
            {identity.initials}
          </span>
          <span className="hidden flex-col leading-tight sm:flex">
            <span className="semi-wide text-[0.95rem] font-bold">{identity.name}</span>
            <span className="font-mono text-xs text-ink-soft">AI engineer · {tr(identity.location).split(",")[0]}</span>
          </span>
          <span className="sr-only sm:hidden">{identity.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {ui.nav.map((item) => {
              const isActive = active === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={navHref(item.href)}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex h-10 items-center rounded-full px-3.5 text-sm font-medium transition-colors duration-200",
                      isActive ? "bg-signal-tint text-signal-ink" : "text-ink hover:bg-paper"
                    )}
                  >
                    {tr(item.label)}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={switchLanguagePath(pathname, otherLanguage)}
            hrefLang={otherLanguage}
            lang={otherLanguage}
            aria-label={tr(ui.toggleLanguage)}
            className="inline-flex h-11 min-w-11 items-center justify-center rounded-[10px] border border-rule bg-canvas px-3 font-mono text-xs font-medium text-ink uppercase transition-colors duration-200 hover:border-ink"
          >
            {otherLanguage}
          </Link>

          <a
            href={BOOKING_URL || navHref("#contact")}
            {...(BOOKING_URL ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="hidden h-11 items-center rounded-[10px] bg-signal px-4 text-sm font-semibold text-white transition-colors duration-200 hover:bg-ink sm:inline-flex"
          >
            {tr(ui.bookCall)}
          </a>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? tr(ui.closeMenu) : tr(ui.openMenu)}
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-[10px] border border-rule bg-canvas text-ink lg:hidden [touch-action:manipulation]"
          >
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div id="mobile-nav" hidden={!open} className="border-t border-rule bg-canvas lg:hidden">
        <nav aria-label="Primary (mobile)" className="px-4 py-4 sm:px-8">
          <ul className="flex flex-col">
            {ui.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={navHref(item.href)}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center rounded-md px-2 text-base font-medium text-ink hover:bg-paper"
                >
                  {tr(item.label)}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-rule pt-4">
            <a
              href={identity.cv}
              download="Ibrahim_Goumrane_CV.pdf"
              className="inline-flex min-h-11 items-center rounded-lg bg-signal px-4 text-sm font-semibold text-white"
            >
              {tr(ui.downloadCvLong)}
            </a>
            <a
              href={identity.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-rule text-ink-soft"
              aria-label="GitHub"
            >
              <Github className="size-5" aria-hidden="true" />
            </a>
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-rule text-ink-soft"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-5" aria-hidden="true" />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
