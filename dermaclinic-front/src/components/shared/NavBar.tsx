import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import type { NavBarProps } from "../../types";
import { useLang } from "../../context/LanguageContext";
import { exportClinicalHistoryPdf } from "../../services/clinicalHistoryService";
import PdfExportModal from "./PdfExportModal";

export default function NavBar({ onBookAppointment }: NavBarProps) {
    const { t } = useTranslation();
    const { lang } = useLang();
    const [scrolled, setScrolled] = useState<boolean>(false);
    const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
    const [pdfCode, setPdfCode] = useState<string>("");
    const [showPdfInput, setShowPdfInput] = useState<boolean>(false);
    const [pdfLoading, setPdfLoading] = useState<boolean>(false);
    const [pdfError, setPdfError] = useState<string | null>(null);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", handler, { passive: true });
        handler();
        return () => window.removeEventListener("scroll", handler);
    }, []);

    const closeDrawer = () => setDrawerOpen(false);

    const handlePdfDownload = async (): Promise<void> => {
        const code = pdfCode.trim();
        if (!code) { setPdfError(t("nav.pdfCodeRequired")); return; }
        setPdfLoading(true);
        setPdfError(null);
        try {
            const blob = await exportClinicalHistoryPdf(code, lang);
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `historia-clinica-${code}.pdf`;
            a.click();
            URL.revokeObjectURL(url);
            setShowPdfInput(false);
            setPdfCode("");
        } catch {
            setPdfError(t("nav.pdfError"));
        } finally {
            setPdfLoading(false);
        }
    };

    return (
        <>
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
                    <button
                        className="nav-bar__link nav-bar__link--btn"
                        onClick={() => { setShowPdfInput((v) => !v); setPdfError(null); }}
                        title={t("nav.myClinicalHistory")}
                    >
                        {t("nav.myClinicalHistory")}
                    </button>
                </div>

                <div className="nav-bar__actions">
                    <LanguageSwitcher variant={scrolled ? "dark" : "light"} />
                    {onBookAppointment && (
                        <button className="btn btn--primary" onClick={onBookAppointment}>
                            {t("nav.bookAppointment")}
                        </button>
                    )}
                    <button
                        className="nav-bar__mobile-toggle"
                        onClick={() => setDrawerOpen(true)}
                        aria-label="Open menu"
                    >
                        &#9776;
                    </button>
                </div>
            </nav>

            {/* Mobile overlay */}
            {drawerOpen && (
                <div
                    className="nav-bar__mobile-overlay"
                    onClick={closeDrawer}
                    style={{ display: "block" }}
                />
            )}

            {/* Mobile drawer */}
            <div className={`nav-bar__mobile-drawer${drawerOpen ? " nav-bar__mobile-drawer--open" : ""}`}>
                <button className="nav-bar__mobile-close" onClick={closeDrawer}>&#10005;</button>

                <a href="#welcome" className="nav-bar__mobile-link" onClick={closeDrawer}>{t("nav.about")}</a>
                <a href="#services" className="nav-bar__mobile-link" onClick={closeDrawer}>{t("nav.services")}</a>
                <a href="#contact" className="nav-bar__mobile-link" onClick={closeDrawer}>{t("nav.contact")}</a>
                <button
                    className="nav-bar__mobile-link"
                    onClick={() => { setShowPdfInput((v) => !v); setPdfError(null); closeDrawer(); }}
                >
                    {t("nav.myClinicalHistory")}
                </button>

                {onBookAppointment && (
                    <button
                        className="btn btn--primary nav-bar__mobile-book-btn"
                        onClick={() => { onBookAppointment(); closeDrawer(); }}
                    >
                        {t("nav.bookAppointment")}
                    </button>
                )}
            </div>

            {showPdfInput && (
                <PdfExportModal
                    open={showPdfInput}
                    code={pdfCode}
                    loading={pdfLoading}
                    error={pdfError}
                    onCodeChange={setPdfCode}
                    onDownload={handlePdfDownload}
                    onClose={() => {
                        setShowPdfInput(false);
                        setPdfCode("");
                        setPdfError(null);
                    }}
                />
            )}
        </>
    );
}