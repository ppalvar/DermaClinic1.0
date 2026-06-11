import { useState, type FormEvent } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../context/AuthContext";
import LanguageSwitcher from "../../components/shared/LanguageSwitcher";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [params] = useSearchParams();
    const { t } = useTranslation();

    const [email, setEmail] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [error, setError] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    const handleSubmit = async (e: FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!email || !password) { setError(true); return; }
        setLoading(true);
        setError(false);
        try {
            await login(email, password);
            navigate(params.get("returnUrl") ?? "/backoffice");
        } catch {
            setError(true);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bo-login-shell">
            <div className="bo-login-card">
                <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "0.5rem" }}>
                    <LanguageSwitcher variant="dark" />
                </div>

                <Link to="/" className="bo-login-brand">
                    <span className="bo-login-brand__icon">&#10022;</span>
                    <span className="bo-login-brand__name">DermaClinic</span>
                </Link>

                <p className="bo-login-eyebrow">{t("login.eyebrow")}</p>
                <h1 className="bo-login-title">{t("login.title")}</h1>

                {error && (
                    <p className="bo-login-error" role="alert">{t("login.error")}</p>
                )}

                <form className="bo-login-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label className="form-label" htmlFor="email">{t("login.emailLabel")}</label>
                        <input
                            id="email" type="email" className="form-input"
                            placeholder={t("login.emailPlaceholder")} autoComplete="email"
                            value={email} onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label className="form-label" htmlFor="password">{t("login.passwordLabel")}</label>
                        <input
                            id="password" type="password" className="form-input"
                            placeholder={t("login.passwordPlaceholder")} autoComplete="current-password"
                            value={password} onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>
                    <button
                        type="submit"
                        className="btn btn--primary bo-login-submit"
                        disabled={loading}
                    >
                        {loading ? t("login.submitting") : t("login.submit")}
                    </button>
                </form>

                <Link to="/" className="bo-login-back">{t("login.backToWebsite")}</Link>
            </div>
        </div>
    );
}