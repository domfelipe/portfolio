"use client";

import { useI18n } from "@/i18n/context";

export default function Marquee() {
  const { t } = useI18n();
  const items = [...t.marquee, ...t.marquee];

  return (
    <div className="group overflow-hidden border-y border-line bg-surface/70">
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 px-4 py-3.5 font-mono text-xs tracking-[0.22em] whitespace-nowrap text-mute uppercase"
          >
            {item}
            <span className="text-brand">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
