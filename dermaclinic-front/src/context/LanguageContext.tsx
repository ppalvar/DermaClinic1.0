import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";
import type { Lang } from "../types";
import { LANG_KEY } from "../i18n";

interface LanguageContextValue {
    lang: Lang;
    setLang: (lang: Lang) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
    const { i18n } = useTranslation();
    const [lang, setLangState] = useState<Lang>(
        (localStorage.getItem(LANG_KEY) as Lang) ?? "es"
    );

    const setLang = useCallback(
        (newLang: Lang) => {
            setLangState(newLang);
            localStorage.setItem(LANG_KEY, newLang);
            i18n.changeLanguage(newLang);
        },
        [i18n]
    );

    return (
        <LanguageContext.Provider value={{ lang, setLang }}>
            {children}
        </LanguageContext.Provider>
    );
}

export function useLang(): LanguageContextValue {
    const ctx = useContext(LanguageContext);
    if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
    return ctx;
}