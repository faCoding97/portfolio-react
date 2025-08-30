import { motion, useReducedMotion } from "framer-motion";
import { skills } from "../data/skills";
import { useTranslation } from "react-i18next";

export default function Skills() {
  const { t } = useTranslation();
  const prefersReduced = useReducedMotion();
  return (
    <div className="mx-auto max-w-6xl px-6 py-24">
      <motion.h3
        className="text-2xl md:text-3xl font-bold"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}>
        {t("skills_title")}
      </motion.h3>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {skills.map((s) => (
          <motion.div
            key={s.name}
            className="card p-5"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <div className="flex items-center justify-between">
              <span className="font-semibold">{s.name}</span>
              <span className="text-sm text-neutral-600 dark:text-neutral-400">
                {s.level}%
              </span>
            </div>
            <div
              className="mt-3 h-2 w-full rounded overflow-hidden
             bg-neutral-200 dark:bg-white/10">
              {prefersReduced ? (
                <div
                  className="h-full progress-bg"
                  style={{ width: `${s.level}%` }}
                />
              ) : (
                <motion.div
                  className="h-full progress-bg"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${s.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                />
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
