import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function ProtectedRoute() {
    const { isAuthenticated } = useAuth();
    const location = useLocation();

    if (!isAuthenticated) {
        return (
            <Navigate
                to={`/backoffice/login?returnUrl=${encodeURIComponent(location.pathname)}`}
                replace
            />
        );
    }

    return <Outlet />;
}