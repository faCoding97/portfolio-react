import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();
  return (
    <div className="mx-auto max-w-2xl px-6 py-24">
      <motion.h3
        className="text-2xl md:text-3xl font-bold"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}>
        {t("contact_title")}
      </motion.h3>
      <form
        className="mt-6 grid gap-4"
        action="https://formspree.io/f/YOUR_FORMSPREE_ID"
        method="POST">
        <input
          required
          name="name"
          placeholder={t("contact_name")}
          className="w-full rounded-xl px-4 py-3 outline-none
            border border-neutral-300 dark:border-white/10  bg-white/70 dark:bg-black/40 focus:ring-2 focus:ring-neutral-300 dark:focus:ring-white/20
           transition-colors"
        />
        <input
          required
          type="email"
          name="email"
          placeholder={t("contact_email")}
          className="w-full rounded-xl px-4 py-3 outline-none
            border border-neutral-300 dark:border-white/10  bg-white/70 dark:bg-black/40 focus:ring-2 focus:ring-neutral-300 dark:focus:ring-white/20
           transition-colors"
        />
        <textarea
          required
          name="message"
          rows="5"
          placeholder={t("contact_message")}
          className="w-full rounded-xl px-4 py-3 outline-none
            border border-neutral-300 dark:border-white/10  bg-white/70 dark:bg-black/40 focus:ring-2 focus:ring-neutral-300 dark:focus:ring-white/20
           transition-colors"></textarea>
        <button
          className="mt-2 rounded-xl px-5 py-3 font-semibold
            bg-neutral-900 text-white
            dark:bg-white dark:text-black
            hover:opacity-90 transition">
          {t("send")}
        </button>
      </form>
    </div>
  );
}
