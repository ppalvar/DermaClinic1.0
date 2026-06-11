import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [params] = useSearchParams();

    const [email, setEmail] = useState<string>('');
    const [password, setPassword] = useState<string>('');
    const [error, setError] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!email || !password) { setError(true); return; }
        setLoading(true);
        setError(false);
        try {
            await login(email, password);
            navigate(params.get('returnUrl') ?? '/backoffice');
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bo-login-shell">
            <div className="bo-login-card">
                <Link to="/" className="bo-login-brand">
                    <span className="bo-login-brand__icon">✦</span>
                    <span className="bo-login-brand__name">DermaClinic</span>
                </Link>

                <p className="bo-login-eyebrow">Back-Office Access</p>
                <h1 className="bo-login-title">Sign in</h1>

                {error && (
                    <p className="bo-login-error" role="alert">
                        Invalid email or password. Please try again.
                    </p>
                )}

                <form className="bo-login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="email">Email address</label>
                        <input
                            id="email" type="email" className="form-input"
                            placeholder="admin@dermaclinic.com" autoComplete="email"
                            value={email} onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label" htmlFor="password">Password</label>
                        <input
                            id="password" type="password" className="form-input"
                            placeholder="••••••••••••" autoComplete="current-password"
                            value={password} onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn btn--primary bo-login-submit"
                        disabled={loading}
                    >
                        {loading ? 'Signing in…' : 'Sign in'}
                    </button>
                </form>

                <Link to="/" className="bo-login-back">← Back to website</Link>
            </div>
        </div>
    );
}