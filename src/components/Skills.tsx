"use client";

import { useI18n } from "@/i18n/context";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Skills() {
  const { t } = useI18n();
  const groups = Object.entries(t.skills.groups);

  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading label={t.skills.label} heading={t.skills.heading} sub={t.skills.sub} />

      <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {groups.map(([key, group], i) => (
          <Reveal key={key} delay={i * 0.08}>
            <div className="group h-full rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_16px_48px_-16px_var(--glow-b)]">
              <p className="font-mono text-xs text-brand">{`0${i + 1}.`}</p>
              <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-ink">
                {group.title}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm text-mute transition-all duration-200 hover:translate-x-1 hover:text-ink"
                  >
                    <span className="text-accent">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
