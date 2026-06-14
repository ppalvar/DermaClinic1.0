import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { CreateMedicalRecordPayload } from "../../../types/clinical";

interface Props {
    patientId: number;
    onSubmit: (payload: CreateMedicalRecordPayload) => Promise<void>;
    onCancel: () => void;
    saving: boolean;
    error: string | null;
}

export default function StartClinicHistoryForm({ patientId, onSubmit, onCancel, saving, error }: Props) {
    const { t } = useTranslation();
    const [personalHistory, setPersonalHistory] = useState("");
    const [familyHistory, setFamilyHistory] = useState("");
    const [allergies, setAllergies] = useState("");
    const [medications, setMedications] = useState("");
    const [isAtopic, setIsAtopic] = useState(false);
    const [hasPhoto, setHasPhoto] = useState(false);
    const [smoker, setSmoker] = useState(false);
    const [consentSigned, setConsentSigned] = useState(false);
    const [notes, setNotes] = useState("");

    const inputStyle: React.CSSProperties = { padding: "0.45rem 0.65rem", border: "1px solid rgba(0,0,0,0.15)", borderRadius: 6, fontSize: "var(--text-sm)", width: "100%" };
    const labelStyle: React.CSSProperties = { fontSize: "var(--text-xs)", fontWeight: 600, color: "rgba(44,44,44,0.6)" };
    const fieldStyle: React.CSSProperties = { display: "flex", flexDirection: "column", gap: "0.2rem", marginBottom: "0.8rem" };

    const handleSubmit = async () => {
        await onSubmit({
            patientId,
            personalPathologicalHistory: personalHistory || undefined,
            familyDermatologicalHistory: familyHistory || undefined,
            knownAllergies: allergies || undefined,
            currentMedications: medications || undefined,
            isAtopic, hasPhotodermatosis: hasPhoto, smoker, consentSigned,
            additionalNotes: notes || undefined,
        });
    };

    return (
        <div className="ph-start-history-form">
            <h3 style={{ margin: "0 0 1rem", fontSize: "var(--text-base)" }}>{t("patients.startHistoryTitle")}</h3>
            {error && <p style={{ color: "var(--color-danger)", marginBottom: "0.8rem", fontSize: "var(--text-sm)" }}>{error}</p>}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.personalHistory")}</label>
                    <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 60 }} value={personalHistory} onChange={e => setPersonalHistory(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.familyHistory")}</label>
                    <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 60 }} value={familyHistory} onChange={e => setFamilyHistory(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.knownAllergies")}</label>
                    <input style={inputStyle} value={allergies} onChange={e => setAllergies(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.currentMedications")}</label>
                    <input style={inputStyle} value={medications} onChange={e => setMedications(e.target.value)} />
                </div>
            </div>

            <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", margin: "0.5rem 0 0.8rem" }}>
                <label style={{ fontSize: "var(--text-sm)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
                    <input type="checkbox" checked={isAtopic} onChange={e => setIsAtopic(e.target.checked)} /> {t("patients.atopic")}
                </label>
                <label style={{ fontSize: "var(--text-sm)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
                    <input type="checkbox" checked={hasPhoto} onChange={e => setHasPhoto(e.target.checked)} /> {t("patients.photodermatosis")}
                </label>
                <label style={{ fontSize: "var(--text-sm)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
                    <input type="checkbox" checked={smoker} onChange={e => setSmoker(e.target.checked)} /> {t("patients.smoker")}
                </label>
                <label style={{ fontSize: "var(--text-sm)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
                    <input type="checkbox" checked={consentSigned} onChange={e => setConsentSigned(e.target.checked)} /> {t("patients.consentSigned")}
                </label>
            </div>

            <div style={fieldStyle}>
                <label style={labelStyle}>{t("patients.additionalNotes")}</label>
                <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 50 }} value={notes} onChange={e => setNotes(e.target.value)} />
            </div>

            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end" }}>
                <button type="button" className="btn btn--outline" onClick={onCancel} disabled={saving}>{t("patients.cancel")}</button>
                <button type="button" className="btn btn--primary" onClick={handleSubmit} disabled={saving}>
                    {saving ? t("patients.saving") : t("patients.startHistoryBtn")}
                </button>
            </div>
        </div>
    );
}