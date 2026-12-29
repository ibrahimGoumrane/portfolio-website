"use client";

import { useLanguage } from "@/lib/language-context";
import { ui } from "@/lib/content";
import { Hero, SystemMap } from "./hero";
import { Section, SectionHeading } from "./primitives";
import { Work } from "./work";
import { Offers } from "./offers";
import { Testimonials } from "./testimonials";
import { About } from "./about";
import { Projects } from "./projects";
import { Writing } from "./writing";

export function Home() {
  const { tr } = useLanguage();

  return (
    <>
      <Hero />
      <Work />
      <Offers />
      <Section id="system" bleed="graph-paper border-t border-rule">
        <SectionHeading index={tr(ui.eyebrows.how)} title={tr(ui.sections.how)} />
        <SystemMap />
      </Section>
      <Testimonials />
      <About />
      <Projects />
      <Writing />
    </>
  );
}
