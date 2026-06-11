import { useLang } from "../../context/LanguageContext";
import type { Lang } from "../../types";

const LANGS: { code: Lang; flag: string; label: string }[] = [
    { code: "es", flag: "es", label: "ES" },
    { code: "en", flag: "gb", label: "EN" },
    { code: "pt", flag: "br", label: "PT" },
];

interface LanguageSwitcherProps {
    variant?: "light" | "dark";
}

export default function LanguageSwitcher({ variant = "dark" }: LanguageSwitcherProps) {
    const { lang, setLang } = useLang();

    return (
        <div className={`lang-switcher lang-switcher--${variant}`}>
            {LANGS.map(({ code, flag, label }) => (
                <button
                    key={code}
                    type="button"
                    className={`lang-switcher__btn${lang === code ? " lang-switcher__btn--active" : ""}`}
                    onClick={() => setLang(code)}
                    aria-label={`Switch language to ${label}`}
                    aria-pressed={lang === code}
                >
                    <span className={`lang-switcher__flag fi fi-${flag}`} aria-hidden="true"></span>
                    <span className="lang-switcher__code">{label}</span>
                </button>
            ))}
        </div>
    );
}