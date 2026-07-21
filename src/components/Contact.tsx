"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { useI18n } from "@/i18n/context";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { GithubIcon, LinkedinIcon } from "./icons";

const EMAIL = "feliperdomingues@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/feliperdomingues/";
const GITHUB = "https://github.com/domfelipe";

export default function Contact() {
  const { t } = useI18n();

  const rows = [
    { label: t.contact.card.email, value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
    { label: t.contact.card.github, value: "@domfelipe", href: GITHUB, icon: GithubIcon },
    {
      label: t.contact.card.linkedin,
      value: "/in/feliperdomingues",
      href: LINKEDIN,
      icon: LinkedinIcon,
    },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <SectionHeading
            label={t.contact.label}
            heading={t.contact.heading}
            sub={t.contact.sub}
          />
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="group inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 font-mono text-sm font-semibold text-bg transition-all hover:-translate-y-0.5 hover:bg-brand-strong hover:shadow-lg hover:shadow-[var(--glow-a)]"
              >
                <Mail className="size-4" />
                {t.contact.emailBtn}
              </a>
              <a
                href={LINKEDIN}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-6 py-3 font-mono text-sm text-ink transition-all hover:-translate-y-0.5 hover:border-[#0a66c2] hover:text-[#0a66c2]"
              >
                <LinkedinIcon className="size-4" />
                {t.contact.linkedinBtn}
              </a>
              <a
                href={GITHUB}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-6 py-3 font-mono text-sm text-ink transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
              >
                <GithubIcon className="size-4" />
                {t.contact.githubBtn}
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="overflow-hidden rounded-xl border border-[var(--term-line)] bg-[var(--term-bg)] shadow-2xl shadow-black/40">
            <div className="flex items-center gap-2 border-b border-[var(--term-line)] px-4 py-3">
              <span className="size-3 rounded-full bg-[#ff5f57]" />
              <span className="size-3 rounded-full bg-[#febc2e]" />
              <span className="size-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-xs text-[#7d8da1]">~/felipe/contato</span>
            </div>
            <div className="space-y-4 p-6 font-mono text-[13px]">
              <p className="text-[#e9eef5]">
                <span className="font-semibold text-[#f5a524]">$</span>
                <span className="ml-2 text-[#7d8da1]">{t.contact.card.prompt}</span>
              </p>
              {rows.map((row) => (
                <a
                  key={row.label}
                  href={row.href}
                  target={row.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-center gap-3 rounded-lg border border-transparent px-3 py-2.5 transition-all hover:border-[var(--term-line)] hover:bg-white/5"
                >
                  <row.icon className="size-4 shrink-0 text-[#7d8da1] transition-colors group-hover:text-[#f5a524]" />
                  <span className="w-20 shrink-0 text-[#7d8da1]">{row.label}</span>
                  <span className="truncate text-[#e9eef5] transition-colors group-hover:text-[#f5a524]">
                    {row.value}
                  </span>
                  <ArrowUpRight className="ml-auto size-3.5 shrink-0 text-[#7d8da1] opacity-0 transition-all group-hover:opacity-100" />
                </a>
              ))}
              <p className="flex items-center gap-3 px-3 py-2.5">
                <span className="w-20 shrink-0 text-[#7d8da1]">{t.contact.card.statusLabel}</span>
                <span className="flex items-center gap-2 text-[#3ecf8e]">
                  <span className="relative flex size-1.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#3ecf8e] opacity-60" />
                    <span className="relative inline-flex size-1.5 rounded-full bg-[#3ecf8e]" />
                  </span>
                  {t.contact.card.status}
                </span>
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
