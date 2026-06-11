import { useState } from 'react';
import { Outlet, useOutletContext } from 'react-router-dom';
import BackofficeSidebar from '../shared/BackofficeSidebar';
import type { BackofficeOutletContext } from '../../types';

export default function BackofficeLayout() {
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
    const [pageTitle, setPageTitle] = useState<string>('Dashboard');
    const [pageSubtitle, setPageSubtitle] = useState<string>('');

    return (
        <div className="bo-shell">
            <BackofficeSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="bo-content">
                <header className="bo-topbar">
                    <div>
                        <h1 className="bo-topbar__title">{pageTitle}</h1>
                        {pageSubtitle && (
                            <p className="bo-topbar__subtitle">{pageSubtitle}</p>
                        )}
                    </div>
                    <button
                        className="bo-mobile-toggle"
                        onClick={() => setSidebarOpen(true)}
                        aria-label="Open navigation"
                    >
                        ☰
                    </button>
                </header>

                <main className="bo-main">
                    <Outlet context={{ setPageTitle, setPageSubtitle } satisfies BackofficeOutletContext} />
                </main>
            </div>
        </div>
    );
}

/**
 * Typed helper hook used in each backoffice page to set the topbar title.
 * Replace the useState-based call with useEffect for a cleaner pattern.
 */
export function usePageTitle(title: string, subtitle = ''): void {
    const ctx = useOutletContext<BackofficeOutletContext>();
    // useEffect runs after mount and whenever title/subtitle change
     
    useState(() => {
        ctx?.setPageTitle(title);
        ctx?.setPageSubtitle(subtitle);
    });
}