import { useTranslation } from "react-i18next";

export default function SiteFooter() {
    const { t } = useTranslation();

    return (
        <footer className="site-footer" id="contact">
            <div className="site-footer__inner">
                <div>
                    <p className="site-footer__logo">DermaClinic</p>
                    <p className="site-footer__tagline">{t("footer.tagline")}</p>
                </div>
                <div>
                    <p className="site-footer__nav-title">{t("footer.navigate")}</p>
                    <ul className="site-footer__nav-list">
                        <li><a href="#welcome" className="site-footer__link">{t("nav.about")}</a></li>
                        <li><a href="#services" className="site-footer__link">{t("nav.services")}</a></li>
                    </ul>
                </div>
                <div>
                    <p className="site-footer__nav-title">{t("footer.contact")}</p>
                    <ul className="site-footer__nav-list">
                        <li>
                            <a href="mailto:info@dermaclinic.com" className="site-footer__link">
                                info@dermaclinic.com
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="site-footer__bottom">
                <p className="site-footer__copyright">
                    &copy; {new Date().getFullYear()} DermaClinic. {t("footer.allRightsReserved")}
                </p>
            </div>
        </footer>
    );
}