import {
    createContext,
    useContext,
    useState,
    useCallback,
    type ReactNode,
} from 'react';
import {
    login as apiLogin,
    logout as apiLogout,
    getStoredUser,
} from '../services/authService';
import type { AuthContextValue, AuthUser } from '../types';

const AuthContext = createContext<AuthContextValue | null>(null);

interface AuthProviderProps {
    children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());

    const login = useCallback(async (email: string, password: string): Promise<AuthUser> => {
        const u = await apiLogin(email, password);
        setUser(u);
        return u;
    }, []);

    const logout = useCallback((): void => {
        apiLogout();
        setUser(null);
    }, []);

    const isAdmin = user?.role === 'Admin';
    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{ user, isAuthenticated, isAdmin, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextValue {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
    return ctx;
}