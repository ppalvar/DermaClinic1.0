import { Outlet } from 'react-router-dom';
import SiteFooter from '../shared/SiteFooter';

export default function PublicLayout() {
    return (
        <>
            <main>
                <Outlet />
            </main>
            <SiteFooter />
        </>
    );
}