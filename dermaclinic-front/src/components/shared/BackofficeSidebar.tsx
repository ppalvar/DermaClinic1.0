import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import type { BackofficeSidebarProps } from '../../types';

interface NavItem {
    to: string;
    label: string;
    exact?: boolean;
}

const navItems: NavItem[] = [
    { to: '/backoffice', label: 'Dashboard', exact: true },
    { to: '/backoffice/appointments', label: 'Appointments' },
    { to: '/backoffice/homepage', label: 'Homepage' },
    { to: '/backoffice/users', label: 'Users' },
];

export default function BackofficeSidebar({ isOpen, onClose }: BackofficeSidebarProps) {
    const { logout } = useAuth();

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    style={{ position: 'fixed', inset: 0, zIndex: 499, background: 'rgba(0,0,0,0.4)' }}
                    onClick={onClose}
                />
            )}

            <aside className={`bo-sidebar ${isOpen ? 'bo-sidebar--open' : ''}`}>
                <a href="/" className="bo-sidebar__brand">
                    <span style={{ fontSize: 'var(--text-lg)', color: 'var(--color-primary)' }}>✦</span>
                    <span className="bo-sidebar__brand-text">DermaClinic</span>
                    <span className="bo-sidebar__badge">Admin</span>
                </a>

                <nav className="bo-sidebar__nav">
                    <p className="bo-sidebar__section-label">Overview</p>
                    {navItems.slice(0, 1).map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.exact}
                            className={({ isActive }) =>
                                `bo-sidebar__nav-link${isActive ? ' bo-sidebar__nav-link--active' : ''}`
                            }
                            onClick={onClose}
                        >
                            {item.label}
                        </NavLink>
                    ))}

                    <p className="bo-sidebar__section-label">Management</p>
                    {navItems.slice(1).map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `bo-sidebar__nav-link${isActive ? ' bo-sidebar__nav-link--active' : ''}`
                            }
                            onClick={onClose}
                        >
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="bo-sidebar__footer">
                    <button
                        className="bo-sidebar__back-link"
                        style={{ background: 'none', border: 'none', cursor: 'pointer', width: '100%', textAlign: 'left' }}
                        onClick={logout}
                    >
                        Sign out
                    </button>
                    <a href="/" className="bo-sidebar__back-link" style={{ display: 'block', marginTop: '0.5rem' }}>
                        ← Back to website
                    </a>
                </div>
            </aside>
        </>
    );
}