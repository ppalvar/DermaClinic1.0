import { type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import type { CreateUserPayload } from "../../../types";

interface UserFormProps {
    form: CreateUserPayload;
    editingId: number | null;
    saving: boolean;
    formError: string | null;
    showValidation: boolean;
    onChange: <K extends keyof CreateUserPayload>(field: K) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    onSave: () => void;
    onCancel: () => void;
}

export default function UserForm({
    form, editingId, saving, formError, showValidation, onChange, onSave, onCancel,
}: UserFormProps) {
    const { t } = useTranslation();

    const fieldClass = (val: string) =>
        `form-input${showValidation && !val ? " form-input--error" : ""}`;

    return (
        <div className="bo-form-panel">
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "var(--text-base)", color: "var(--color-primary)", margin: 0 }}>
                {editingId !== null ? t("users.editUser") : t("users.newUser")}
            </h3>
            {formError && <p className="modal-box__error" role="alert">{formError}</p>}

            <div className="bo-form-row">
                <div className="form-group">
                    <label className="form-label" htmlFor="u-name">{t("users.fieldFullName")} *</label>
                    <input
                        id="u-name"
                        type="text"
                        className={fieldClass(form.fullName)}
                        placeholder={t("users.fieldNamePlaceholder")}
                        value={form.fullName}
                        onChange={onChange("fullName")}
                    />
                    {showValidation && !form.fullName && (
                        <span className="form-error">{t("users.errorName")}</span>
                    )}
                </div>
                <div className="form-group">
                    <label className="form-label" htmlFor="u-email">{t("users.fieldEmail")} *</label>
                    <input
                        id="u-email"
                        type="email"
                        className={fieldClass(form.email)}
                        placeholder={t("users.fieldEmailPlaceholder")}
                        value={form.email}
                        onChange={onChange("email")}
                    />
                    {showValidation && !form.email && (
                        <span className="form-error">{t("users.errorEmail")}</span>
                    )}
                </div>
            </div>

            <div className="bo-form-row">
                <div className="form-group">
                    <label className="form-label" htmlFor="u-role">{t("users.fieldRole")} *</label>
                    <select id="u-role" className="form-select" value={form.role} onChange={onChange("role")}>
                        <option value="Doctor">{t("users.roleDoctor")}</option>
                        <option value="Admin">{t("users.roleAdmin")}</option>
                    </select>
                </div>
                <div className="form-group" style={{ justifyContent: "flex-end", flexDirection: "row", alignItems: "flex-end", gap: "var(--space-xs)" }}>
                    <button className="btn btn--primary" onClick={onSave} disabled={saving} style={{ fontSize: "var(--text-xs)" }}>
                        {editingId !== null ? t("users.saveChanges") : t("users.create")}
                    </button>
                    <button className="btn btn--outline" onClick={onCancel} style={{ fontSize: "var(--text-xs)" }}>
                        {t("users.cancel")}
                    </button>
                </div>
            </div>
        </div>
    );
}