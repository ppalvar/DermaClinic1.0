import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import es from "./locales/es.json";
import en from "./locales/en.json";
import pt from "./locales/pt.json";

const STORAGE_KEY = "gfa_lang";

const savedLang = localStorage.getItem(STORAGE_KEY);
const defaultLang = (savedLang === "es" || savedLang === "en" || savedLang === "pt")
    ? savedLang
    : "es";

i18n
    .use(initReactI18next)
    .init({
        resources: {
            es: { translation: es },
            en: { translation: en },
            pt: { translation: pt },
        },
        lng: defaultLang,
        fallbackLng: "es",
        interpolation: { escapeValue: false },
    });

export default i18n;
export const LANG_KEY = STORAGE_KEY;