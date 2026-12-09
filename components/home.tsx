"use client";

import { Hero, SystemMap } from "./hero";
import { Section } from "./primitives";
import { Work } from "./work";
import { Testimonials } from "./testimonials";
import { Experience } from "./experience";
import { Projects } from "./projects";
import { Toolbox } from "./stack";

export function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Section id="system" bleed="border-t border-rule">
        <SystemMap />
      </Section>
      <Testimonials />
      <Experience />
      <Projects />
      <Toolbox />
    </>
  );
}
