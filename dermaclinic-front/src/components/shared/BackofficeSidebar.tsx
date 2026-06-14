import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import LanguageSwitcher from "./LanguageSwitcher";
import type { BackofficeSidebarProps, UserRole } from "../../types";
import { getStoredUser } from "../../services/authService";

interface NavItem {
    to: string;
    label: string;
    exact?: boolean;
    roles: UserRole[];
}

interface NavGroup {
    groupLabel: string;
    items: NavItem[];
}

export default function BackofficeSidebar({ isOpen, onClose }: BackofficeSidebarProps) {
    const { logout } = useAuth();
    const { t } = useTranslation();
    const user = getStoredUser();

    const navGroups: NavGroup[] = [
        {
            groupLabel: t("sidebar.overview"),
            items: [
                { to: "/backoffice", label: t("sidebar.dashboard"), exact: true, roles: ["Admin", "Doctor"] },
            ],
        },
        {
            groupLabel: t("sidebar.management"),
            items: [
                { to: "/backoffice/appointments", label: t("sidebar.appointments"), roles: ["Admin", "Doctor"] },
                { to: "/backoffice/homepage", label: t("sidebar.homepage"), roles: ["Admin"] },
                { to: "/backoffice/users", label: t("sidebar.users"), roles: ["Admin"] },
            ],
        },
        {
            groupLabel: t("sidebar.clinicalHistory"),
            items: [
                { to: "/backoffice/patients", label: t("sidebar.patients"), roles: ["Admin", "Doctor"] },
                { to: "/backoffice/nomenclators", label: t("sidebar.nomenclators"), roles: ["Admin"] },
            ],
        },
    ];

    const canSee = (item: NavItem): boolean =>
        !!user && item.roles.includes(user.role);

    return (
        <>
            {isOpen && (
                <div
                    style={{ position: "fixed", inset: 0, zIndex: 499, background: "rgba(0,0,0,0.4)" }}
                    onClick={onClose}
                />
            )}

            <aside className={`bo-sidebar ${isOpen ? "bo-sidebar--open" : ""}`}>
                <a href="/" className="bo-sidebar__brand">
                    <span style={{ fontSize: "var(--text-lg)", color: "var(--color-primary)" }}>&#10022;</span>
                    <span className="bo-sidebar__brand-text">DermaClinic</span>
                    <span className="bo-sidebar__badge">{user?.role || "User"}</span>
                </a>

                <nav className="bo-sidebar__nav">
                    {navGroups.map((group) => {
                        const visibleItems = group.items.filter(canSee);
                        if (visibleItems.length === 0) return null;

                        return (
                            <div key={group.groupLabel}>
                                <p className="bo-sidebar__section-label">{group.groupLabel}</p>
                                {visibleItems.map((item) => (
                                    <NavLink
                                        key={item.to}
                                        to={item.to}
                                        end={item.exact}
                                        className={({ isActive }) =>
                                            `bo-sidebar__nav-link${isActive ? " bo-sidebar__nav-link--active" : ""}`
                                        }
                                        onClick={onClose}
                                    >
                                        {item.label}
                                    </NavLink>
                                ))}
                            </div>
                        );
                    })}
                </nav>

                <div className="bo-sidebar__footer">
                    <button
                        className="bo-sidebar__back-link"
                        style={{ background: "none", border: "none", cursor: "pointer", width: "100%", textAlign: "left" }}
                        onClick={logout}
                    >
                        {t("sidebar.signOut")}
                    </button>
                    <a href="/" className="bo-sidebar__back-link" style={{ display: "block", marginTop: "0.5rem" }}>
                        {t("sidebar.backToWebsite")}
                    </a>
                </div>
            </aside>
        </>
    );
}