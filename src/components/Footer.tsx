"use client";

import { ChevronUp } from "lucide-react";
import { useI18n } from "@/i18n/context";

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-10 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-mono text-xs text-mute">{t.footer.built}</p>
          <p className="mt-1.5 font-mono text-xs text-mute/70">{t.footer.rights}</p>
        </div>
        <a
          href="#top"
          className="group inline-flex items-center gap-1.5 rounded-lg border border-line bg-surface px-4 py-2 font-mono text-xs text-mute transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
        >
          <ChevronUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" />
          {t.footer.top}
        </a>
      </div>
    </footer>
  );
}
