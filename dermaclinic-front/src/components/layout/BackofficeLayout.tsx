import { useState, useEffect, useRef } from "react";
import { Outlet, useOutletContext } from "react-router-dom";
import BackofficeSidebar from "../shared/BackofficeSidebar";
import type { BackofficeOutletContext } from "../../types";
import LanguageSwitcher from "../shared/LanguageSwitcher";

export default function BackofficeLayout() {
    const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
    const [pageTitle, setPageTitle] = useState<string>("Dashboard");
    const [pageSubtitle, setPageSubtitle] = useState<string>("");

    return (
        <div className="bo-shell">
            <BackofficeSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="bo-content">
                <header className="bo-topbar">
                    <div className="bo-topbar__controls">
                        <button
                            className="bo-mobile-toggle"
                            onClick={() => setSidebarOpen(true)}
                            aria-label="Open navigation"
                        >
                            &#9776;
                        </button>
                        <div className="bo-topbar__lang">
                            <LanguageSwitcher variant="dark" />
                        </div>
                    </div>
                    <div className="bo-topbar__heading">
                        <h1 className="bo-topbar__title">{pageTitle}</h1>
                        {pageSubtitle && (
                            <p className="bo-topbar__subtitle">{pageSubtitle}</p>
                        )}
                    </div>
                </header>

                <main className="bo-main">
                    <Outlet context={{ setPageTitle, setPageSubtitle } satisfies BackofficeOutletContext} />
                </main>
            </div>
        </div>
    );
}

export function usePageTitle(title: string, subtitle = ""): void {
    const ctx = useOutletContext<BackofficeOutletContext>();
    const prevTitle = useRef<string>("");
    const prevSubtitle = useRef<string>("");

    useEffect(() => {
        if (!ctx) return;
        if (prevTitle.current !== title) {
            prevTitle.current = title;
            ctx.setPageTitle(title);
        }
        if (prevSubtitle.current !== subtitle) {
            prevSubtitle.current = subtitle;
            ctx.setPageSubtitle(subtitle);
        }
    }, [ctx, title, subtitle]);
}