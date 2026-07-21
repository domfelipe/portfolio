"use client";

import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/i18n/context";
import { projects } from "@/data/projects";
import type { Project } from "@/data/projects";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import CountUp from "./CountUp";
import { GithubIcon } from "./icons";

export default function Projects() {
  const { t, locale } = useI18n();

  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-32">
      <SectionHeading
        label={t.projects.label}
        heading={t.projects.heading}
        sub={t.projects.sub}
      />

      <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {projects.map((project, i) =>
          project.id === "agentes" ? (
            <AgentsCard key={project.id} project={project} index={i + 1} locale={locale} />
          ) : (
            <ProjectCard key={project.id} project={project} index={i + 1} />
          )
        )}
      </div>
    </section>
  );
}

function spanFor(project: Project) {
  if (project.id === "mika") return "md:col-span-2 lg:col-span-7";
  if (project.id === "agentes") return "md:col-span-2 lg:col-span-5";
  return "lg:col-span-4";
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useI18n();
  const info = t.projects.items[project.id];
  const inner = (
    <>
      <div className="flex items-center justify-between">
        <span className="font-mono text-xs text-mute">
          {String(index).padStart(2, "0")}
        </span>
        {project.repo ? (
          <ArrowUpRight className="size-4 text-mute transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand" />
        ) : (
          <GithubIcon className="size-4 text-mute transition-colors group-hover:text-brand" />
        )}
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink transition-colors group-hover:text-brand">
        {info.title}
      </h3>
      <p className="mt-3 flex-1 leading-relaxed text-mute">{info.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-line bg-raised px-2.5 py-1 font-mono text-[11px] text-mute"
          >
            {tag}
          </span>
        ))}
      </div>
    </>
  );

  const classes =
    "group relative flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_16px_48px_-16px_var(--glow-a)]";

  return (
    <Reveal className={spanFor(project)} delay={(index % 3) * 0.08}>
      {project.repo ? (
        <a href={project.repo} target="_blank" rel="noreferrer" className={classes}>
          {inner}
        </a>
      ) : (
        <div className={classes}>{inner}</div>
      )}
    </Reveal>
  );
}

function AgentsCard({
  project,
  index,
  locale,
}: {
  project: Project;
  index: number;
  locale: string;
}) {
  const { t } = useI18n();
  const info = t.projects.items.agentes;

  return (
    <Reveal className={spanFor(project)} delay={0.08}>
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-brand/40 bg-raised p-6">
        <div className="pointer-events-none absolute -top-24 -right-24 size-64 rounded-full bg-[var(--glow-a)] blur-3xl" />
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-mute">{String(index).padStart(2, "0")}</span>
          <span className="flex items-center gap-2 rounded-full border border-accent/40 bg-surface px-3 py-1 font-mono text-[10px] tracking-widest text-accent uppercase">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
            </span>
            live
          </span>
        </div>
        <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-ink">
          {info.title}
        </h3>
        <p className="mt-3 leading-relaxed text-mute">{info.description}</p>
        <div className="mt-auto grid grid-cols-2 gap-4 pt-8">
          <div>
            <CountUp
              to={15000}
              locale={locale}
              suffix="+"
              className="font-display text-4xl font-bold tracking-tight text-brand"
            />
            <p className="mt-1 font-mono text-[11px] tracking-wide text-mute uppercase">
              {t.projects.metrics.people}
            </p>
          </div>
          <div>
            <CountUp
              to={600000}
              locale={locale}
              suffix="+"
              className="font-display text-4xl font-bold tracking-tight text-accent"
            />
            <p className="mt-1 font-mono text-[11px] tracking-wide text-mute uppercase">
              {t.projects.metrics.messages}
            </p>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-mute"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
