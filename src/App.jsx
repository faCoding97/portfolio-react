import { lazy, Suspense, useEffect, useMemo, useRef } from "react";
import Intro from "./components/Intro";
import ProgressBar from "./components/ProgressBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ThemeToggle from "./components/ThemeToggle";
import LanguageToggle from "./components/LanguageToggle";
import { useActiveSection } from "./hooks/useActiveSection";
import { useTranslation } from "react-i18next";
import BackgroundFX from "./components/fx/BackgroundFX";
import CursorGlow from "./components/fx/CursorGlow";

const Projects = lazy(() => import("./components/Projects"));

export default function App() {
  const { t } = useTranslation();
  const heroRef = useRef(null);

  // Sections with i18n labels
  const sections = useMemo(
    () => [
      { id: "frontend", label: t("sections_frontend") },
      { id: "backend", label: t("sections_backend") },
      { id: "database", label: t("sections_database") },
      { id: "fullstack", label: t("sections_fullstack") },
    ],
    [t]
  );

  const ids = sections.map((s) => s.id);
  const activeIndex = useActiveSection(ids);

  const scrollToHero = () =>
    heroRef.current?.scrollIntoView({ behavior: "smooth" });

  // Keyboard shortcuts: 1..4 jump to sections
  useEffect(() => {
    const onKey = (e) => {
      if (["1", "2", "3", "4"].includes(e.key)) {
        const idx = Number(e.key) - 1;
        const id = ids[idx];
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ids]);

  // Sync URL hash with active section
  useEffect(() => {
    const id = ids[activeIndex];
    if (!id) return;
    const url = new URL(window.location);
    url.hash = id;
    history.replaceState(null, "", url);
  }, [activeIndex, ids]);

  return (
    <div className="relative min-h-screen w-full bg-white text-neutral-900 dark:bg-black dark:text-white">
      <BackgroundFX />
      <div className="relative z-[1]">
        <ProgressBar
          sections={sections}
          mode="fixed"
          activeIndex={activeIndex}
        />

        <div className="fixed right-4 top-4 z-[10000] flex gap-2">
          <ThemeToggle />
          <LanguageToggle />
        </div>

        <Intro onEnter={scrollToHero} speed={100} pause={1200} />

        <section id="hero" ref={heroRef} className="relative">
          <Hero />
        </section>

        <Section id="frontend">
          <About />
        </Section>
        <Section id="backend">
          <Skills />
        </Section>
        <Section id="database">
          <Suspense
            fallback={
              <div className="py-24 text-center text-neutral-400">Loading…</div>
            }>
            <Projects />
          </Suspense>
        </Section>
        <Section id="fullstack">
          <Contact />
        </Section>

        <Footer />
      </div>
      {/* Cursor trail روی همه‌چیز اما زیر ProgressBar که fixed هست */}
      <CursorGlow length={28} baseSize={7} smoothing={0.16} />
    </div>
  );
}

function Section({ id, children }) {
  return (
    <section id={id} className="scroll-mt-28">
      {children}
    </section>
  );
}
