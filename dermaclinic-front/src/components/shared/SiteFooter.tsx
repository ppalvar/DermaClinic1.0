export default function SiteFooter() {
    return (
        <footer className="site-footer">
            <div className="site-footer__inner">
                <div>
                    <p className="site-footer__logo">DermaClinic</p>
                    <p className="site-footer__tagline">
                        Expert dermatological care with modern technology and a human touch.
                    </p>
                </div>
                <div>
                    <p className="site-footer__nav-title">Navigate</p>
                    <ul className="site-footer__nav-list">
                        <li><a href="#welcome" className="site-footer__link">About</a></li>
                        <li><a href="#services" className="site-footer__link">Services</a></li>
                    </ul>
                </div>
                <div>
                    <p className="site-footer__nav-title">Contact</p>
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
                    © {new Date().getFullYear()} DermaClinic. All rights reserved.
                </p>
            </div>
        </footer>
    );
}