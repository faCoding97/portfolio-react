import { motion } from "framer-motion";
import { fadeUp } from "../motion/config";
import { useTranslation } from "react-i18next";

export default function About() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-6xl px-6 py-24">
      <motion.h3 className="text-2xl md:text-3xl font-bold" {...fadeUp(0.0)}>
        {t("about_title")}
      </motion.h3>
      <motion.p className="mt-4 muted max-w-3xl" {...fadeUp(0.1)}>
        {t("about_summary")}
      </motion.p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          { k: t("about_frontend_k"), v: t("about_frontend_v") },
          { k: t("about_backend_k"), v: t("about_backend_v") },
          { k: t("about_db_k"), v: t("about_db_v") },
        ].map((item) => (
          <motion.div
            key={item.k}
            className="card p-6"
            {...fadeUp(0.05)}>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">{item.k}</div>
            <div className="mt-1 font-semibold">{item.v}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
