import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en/translation.json";
import fa from "./locales/fa/translation.json";

const saved = typeof window !== "undefined" && localStorage.getItem("lang");
const startLng = saved || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    fa: { translation: fa },
  },
  lng: startLng,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

// Keep <html lang> and direction in sync
function applyLangAttributes(lang) {
  const isFA = lang === "fa";
  const html = document.documentElement;
  html.setAttribute("lang", lang);
  html.setAttribute("dir", isFA ? "rtl" : "ltr");
}

if (typeof window !== "undefined") {
  applyLangAttributes(startLng);
  i18n.on("languageChanged", (lng) => applyLangAttributes(lng));
}

export default i18n;
