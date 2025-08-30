import { motion } from "framer-motion";
import { projects } from "../data/projects";
import { useTranslation } from "react-i18next";

export default function Projects() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-6xl px-6 py-24">
      <motion.h3
        className="text-2xl md:text-3xl font-bold"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}>
        {t("projects_title")}
      </motion.h3>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {projects.map((p) => (
          <motion.a
            key={p.title}
            href={p.live}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden card"
            whileHover={{ y: -4 }}>
            <img
              loading="lazy"
              decoding="async"
              src={p.img}
              alt={p.title}
              className="h-52 w-full object-cover opacity-90 transition group-hover:opacity-100"
            />
            <div className="p-5">
              <div className="font-semibold">{p.title}</div>
              <div className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">{p.desc}</div>
              <div className="mt-3 text-xs text-neutral-500 dark:text-neutral-400">
                {t("live_demo")}
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
