import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import type { NavBarProps } from "../../types";

export default function NavBar({ onBookAppointment }: NavBarProps) {
    const { t } = useTranslation();
    const [scrolled, setScrolled] = useState<boolean>(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handler, { passive: true });
        handler();
        return () => window.removeEventListener("scroll", handler);
    }, []);

    return (
        <nav className={`nav-bar ${scrolled ? "nav-bar--opaque" : "nav-bar--transparent"}`}>
            <div className="nav-bar__brand">
                <Link to="/" className="nav-bar__logo">
                    <span className="nav-bar__logo-icon">&#10022;</span>
                    <span className="nav-bar__logo-text">DermaClinic</span>
                </Link>
            </div>

            <div className="nav-bar__links">
                <a href="#welcome" className="nav-bar__link">{t("nav.about")}</a>
                <a href="#services" className="nav-bar__link">{t("nav.services")}</a>
                <a href="#contact" className="nav-bar__link">{t("nav.contact")}</a>
            </div>

            <div className="nav-bar__actions">
                <LanguageSwitcher variant={scrolled ? "dark" : "light"} />
                {onBookAppointment && (
                    <button className="btn btn--primary" onClick={onBookAppointment}>
                        {t("nav.bookAppointment")}
                    </button>
                )}
            </div>
        </nav>
    );
}