export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://felipedomingues.vercel.app";
