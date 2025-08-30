import { useTranslation } from "react-i18next";

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const isFA = i18n.language === "fa";

  const toggle = () => {
    const next = isFA ? "en" : "fa";
    i18n.changeLanguage(next);
    localStorage.setItem("lang", next);
  };

  return (
    <button
      onClick={toggle}
      className="rounded-xl border px-3 py-2 text-xs
             border-neutral-300 dark:border-white/15
             bg-white/70 dark:bg-black/60
             hover:bg-neutral-100 dark:hover:bg-white/10
             transition-colors"
      aria-label="Toggle language"
      title={isFA ? "Switch to English" : "تغییر به فارسی"}>
      {isFA ? "EN" : "FA"}
    </button>
  );
}
