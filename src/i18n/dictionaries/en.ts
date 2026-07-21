export type TermLineKind = "cmd" | "ok" | "out";

export interface TermLine {
  kind: TermLineKind;
  text: string;
}

export const en = {
  meta: {
    title: "Felipe Domingues — Full-Stack Developer & AI Agent Engineer",
    description:
      "I build digital products and AI agents that talk to real people: 15,000+ people served and 600,000+ messages exchanged.",
  },
  nav: {
    projects: "projects",
    skills: "stack",
    contact: "contact",
  },
  hero: {
    status: "online — agents answering in real time",
    eyebrow: "full-stack developer · AI agent engineer",
    bio: "I turn ideas into digital products and AI agents that hold real conversations — from database to deploy, focused on experience and results.",
    ctaPrimary: "see projects",
    ctaSecondary: "get in touch",
    badges: ["15,000+ people served", "600,000+ messages", "10 products shipped"],
    terminal: {
      title: "felipe@agents: ~",
      lines: [
        { kind: "cmd", text: "mika status --agent felipe" },
        { kind: "ok", text: "telegram: connected" },
        { kind: "ok", text: "memory: synced" },
        { kind: "ok", text: "agents uptime: 24/7" },
        { kind: "cmd", text: "felipe --summary" },
        { kind: "out", text: "Full-stack dev building AI agents" },
        { kind: "out", text: "for real customer conversations." },
      ] satisfies TermLine[],
    },
    floatingBadge: "agents online 24/7",
  },
  marquee: [
    "TypeScript",
    "React",
    "Next.js",
    "AI Agents",
    "Supabase",
    "Telegram Bots",
    "Tailwind",
    "Rust",
    "Cloudflare Workers",
    "LLMs",
    "Railway",
    "TanStack",
  ],
  projects: {
    label: "01 — projects",
    heading: "Things I've built",
    sub: "Real products in production — from SaaS platforms to AI agents serving thousands of people.",
    viewRepo: "view repo",
    items: {
      mika: {
        title: "Mika",
        description:
          "SaaS platform for personal AI agents with native Telegram integration. Multi-tenant container provisioning, one-tap bot onboarding, Paddle payments and a custom agent runtime.",
      },
      agentes: {
        title: "AI Agents in production",
        description:
          "AI agents serving real people every day — from the first “hi” to resolution, with memory, brand voice and human handoff when it matters.",
      },
      medix: {
        title: "Medix",
        description:
          "Medical practice management: scheduling, electronic records and full clinic operations in one fast, focused interface.",
      },
      vitadiet: {
        title: "Vitadiet",
        description:
          "Nutrition platform for clinics: protocols and meal-plan templates, per-patient planning and a patient app with published plans.",
      },
      licitaos: {
        title: "LicitaOS",
        description:
          "Public procurement intelligence: nationwide PNCP radar, fit-score screening and AI-generated analysis in an operational cockpit.",
      },
      boraatender: {
        title: "BoraAtender",
        description:
          "Services marketplace with a coin economy, in-app quotes and Mercado Pago payments — web and Android via Capacitor.",
      },
      barberpass: {
        title: "BarberPass",
        description:
          "A relationship club for barbershops: booking, conversation continuity and membership across client and shop modes.",
      },
      govtech: {
        title: "GovTech",
        description:
          "Municipal platform: transparency portal, ombudsman, official gazette, health triage & records, and internal management.",
      },
      memoryos: {
        title: "Memory-OS",
        description:
          "Memory system for AI agents with layered routing — benchmark hit@1 improved from 3/8 to 8/8.",
      },
      arch: {
        title: "Arch",
        description:
          "A coding-agent harness and TUI in Rust: fullscreen, mouse-interactive, with an extensible plugin architecture.",
      },
    },
    metrics: {
      people: "people served",
      messages: "messages exchanged",
    },
  },
  skills: {
    label: "02 — stack",
    heading: "What I build with",
    sub: "The toolbox behind ten shipped products and agents that never sleep.",
    groups: {
      languages: {
        title: "languages",
        items: ["TypeScript", "JavaScript", "Python", "Rust", "SQL"],
      },
      frontend: {
        title: "frontend",
        items: ["React", "Next.js", "TanStack Start", "Tailwind CSS", "Framer Motion"],
      },
      ai: {
        title: "AI & agents",
        items: [
          "Agent architecture",
          "LLMs & prompt design",
          "Telegram / WhatsApp bots",
          "Ollama",
          "Memory & RAG",
        ],
      },
      infra: {
        title: "infra & backend",
        items: [
          "Supabase · Edge Functions",
          "Cloudflare Workers",
          "Railway · Docker",
          "Vercel",
          "Paddle · Mercado Pago",
        ],
      },
    },
  },
  contact: {
    label: "03 — contact",
    heading: "Let's build something together?",
    sub: "Open to opportunities, projects and conversations about AI agents. Guaranteed human reply — no agent in between.",
    emailBtn: "send an email",
    linkedinBtn: "LinkedIn",
    githubBtn: "GitHub",
    card: {
      prompt: "cat contacts.txt",
      email: "email",
      github: "github",
      linkedin: "linkedin",
      statusLabel: "status",
      status: "open to opportunities",
    },
  },
  footer: {
    built: "Built with Next.js, Tailwind and a few AI agents.",
    rights: "© 2026 Felipe Domingues. All rights reserved.",
    top: "back to top",
  },
};

export type Dictionary = typeof en;
