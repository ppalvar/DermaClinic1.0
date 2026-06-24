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
            <h3 className="pf-title" style={{ fontSize: "var(--text-base)" }}>{t("patients.startHistoryTitle")}</h3>
            {error && <p className="pf-error">{error}</p>}

            <div className="pf-grid">
                <div className="pf-field">
                    <label className="pf-label">{t("patients.personalHistory")}</label>
                    <textarea className="pf-input pf-textarea" value={personalHistory} onChange={(e) => setPersonalHistory(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.familyHistory")}</label>
                    <textarea className="pf-input pf-textarea" value={familyHistory} onChange={(e) => setFamilyHistory(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.knownAllergies")}</label>
                    <input className="pf-input" value={allergies} onChange={(e) => setAllergies(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.currentMedications")}</label>
                    <input className="pf-input" value={medications} onChange={(e) => setMedications(e.target.value)} />
                </div>
            </div>

            <div className="pf-checkbox-row">
                <label className="pf-checkbox-label">
                    <input type="checkbox" checked={isAtopic} onChange={(e) => setIsAtopic(e.target.checked)} /> {t("patients.atopic")}
                </label>
                <label className="pf-checkbox-label">
                    <input type="checkbox" checked={hasPhoto} onChange={(e) => setHasPhoto(e.target.checked)} /> {t("patients.photodermatosis")}
                </label>
                <label className="pf-checkbox-label">
                    <input type="checkbox" checked={smoker} onChange={(e) => setSmoker(e.target.checked)} /> {t("patients.smoker")}
                </label>
                <label className="pf-checkbox-label">
                    <input type="checkbox" checked={consentSigned} onChange={(e) => setConsentSigned(e.target.checked)} /> {t("patients.consentSigned")}
                </label>
            </div>

            <div className="pf-field">
                <label className="pf-label">{t("patients.additionalNotes")}</label>
                <textarea className="pf-input pf-textarea" value={notes} onChange={(e) => setNotes(e.target.value)} />
            </div>

            <div className="pf-actions">
                <button type="button" className="btn btn--outline" onClick={onCancel} disabled={saving}>{t("patients.cancel")}</button>
                <button type="button" className="btn btn--primary" onClick={handleSubmit} disabled={saving}>
                    {saving ? t("patients.saving") : t("patients.startHistoryBtn")}
                </button>
            </div>
        </div>
    );
}