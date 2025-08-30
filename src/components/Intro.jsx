import { motion, useReducedMotion } from "framer-motion";
import { useTypewriter } from "../hooks/useTypewriter";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Intro({ onEnter, speed = 90, pause = 1000 }) {
  const { t } = useTranslation();
  const prefersReduced = useReducedMotion();
  const typed = useTypewriter(
    [t("intro_title"), t("intro_subtitle")],
    speed,
    pause
  );
  const isGlitch = !prefersReduced && typed === t("intro_subtitle");

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center
                 bg-white dark:bg-black transition-colors">
      <motion.h1
        className={`text-4xl md:text-6xl font-extrabold tracking-tight ${isGlitch ? "glitch" : ""}`}
        data-text={typed}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}>
        {typed}
      </motion.h1>

      <motion.p
        className="mt-6 muted max-w-xl text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.8 }}>
        {t("intro_tagline")}
      </motion.p>

      <motion.button
        onClick={onEnter}
        className="mt-10 inline-flex items-center gap-2 rounded-2xl border border-white/20 px-6 py-3 text-sm font-semibold hover:bg-white/10"
        whileHover={prefersReduced ? undefined : { scale: 1.03 }}
        whileTap={prefersReduced ? undefined : { scale: 0.98 }}
        aria-label={t("enter")}>
        {t("enter")}
        <ChevronDown className="h-4 w-4" />
      </motion.button>

      <motion.div
        className="absolute bottom-8 flex items-center gap-2 text-sm text-neutral-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}>
        <span>{t("scroll")}</span>
        <ChevronDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </div>
  );
}
