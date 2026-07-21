import { I18nProvider } from "@/i18n/context";
import { defaultLocale, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const raw = (await params).locale;
  const locale: Locale = locales.includes(raw as Locale) ? (raw as Locale) : defaultLocale;

  return (
    <I18nProvider locale={locale}>
      <Background />
      <Navbar />
      <div id="top">
        <main>
          <Hero />
          <Marquee />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </I18nProvider>
  );
}
