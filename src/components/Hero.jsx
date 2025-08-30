import { motion } from "framer-motion";
import { Github, Linkedin, Instagram } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32">
      <div className="grid items-center gap-12 md:grid-cols-[220px,1fr]">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="h-44 w-44 place-self-center overflow-hidden rounded-full ring-2 ring-white/10">
          <img
            src="/Smaler.png"
            alt="Faraz avatar"
            className="h-full w-full object-cover"
          />
        </motion.div>

        <div>
          <motion.h2
            className="text-3xl md:text-5xl font-bold"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}>
            {t("hero_title")}
          </motion.h2>
          <motion.p
            className="mt-4 muted max-w-2xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}>
            {t("hero_subtitle")}
          </motion.p>
          <motion.div
            className="mt-6 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}>
            <a
              href="#fullstack"
              className="rounded-xl px-5 py-3 text-sm font-semibold bg-neutral-900 text-white dark:bg-white dark:text-black
             transition-colors">
              {t("hire_me")}
            </a>
            <a
              href="#database"
              className="rounded-xl px-5 py-3 text-sm font-semibold
             border border-neutral-300 dark:border-white/20
             hover:bg-neutral-50 dark:hover:bg-white/10
             transition-colors">
              {t("view_work")}
            </a>

            <a
              href="https://github.com/faCoding97"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="ml-auto inline-flex items-center gap-2 opacity-80 hover:opacity-100">
              <Github className="h-5 w-5" /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/farazaghababayi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-2 opacity-80 hover:opacity-100">
              <Linkedin className="h-5 w-5" /> LinkedIn
            </a>
            <a
              href="https://www.instagram.com/faraz_aghababayi"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center gap-2 opacity-80 hover:opacity-100">
              <Instagram className="h-5 w-5" /> Instagram
            </a>

            <a
              href="/cv.pdf"
              download
              type="application/pdf"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold
             border border-neutral-300 dark:border-white/20
             hover:bg-neutral-50 dark:hover:bg-white/10
             transition-colors">
              {t("download_cv")}
            </a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
