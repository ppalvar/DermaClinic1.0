import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { PatientDetail, UpdatePatientPayload, SkinPhototype } from "../../../types/clinical";

interface Props {
    patient: PatientDetail;
    onSubmit: (payload: UpdatePatientPayload) => Promise<void>;
    onCancel: () => void;
    saving: boolean;
    error: string | null;
}

const PHOTOTYPES: SkinPhototype[] = ["TypeI", "TypeII", "TypeIII", "TypeIV", "TypeV", "TypeVI"];

export default function EditPatientForm({ patient, onSubmit, onCancel, saving, error }: Props) {
    const { t } = useTranslation();
    const mr = patient.medicalRecord;

    const [fullName, setFullName] = useState(patient.fullName);
    const [email, setEmail] = useState(patient.email ?? "");
    const [phone, setPhone] = useState(patient.phone ?? "");
    const [address, setAddress] = useState(patient.address ?? "");
    const [occupation, setOccupation] = useState(patient.occupation ?? "");
    const [skinPhototype, setSkinPhototype] = useState<SkinPhototype | "">(patient.skinPhototype ?? "");
    const [referredBy, setReferredBy] = useState(patient.referredBy ?? "");

    const [personalHistory, setPersonalHistory] = useState(mr?.personalPathologicalHistory ?? "");
    const [familyHistory, setFamilyHistory] = useState(mr?.familyDermatologicalHistory ?? "");
    const [allergies, setAllergies] = useState(mr?.knownAllergies ?? "");
    const [medications, setMedications] = useState(mr?.currentMedications ?? "");
    const [isAtopic, setIsAtopic] = useState(mr?.isAtopic ?? false);
    const [hasPhoto, setHasPhoto] = useState(mr?.hasPhotodermatosis ?? false);
    const [smoker, setSmoker] = useState(mr?.smoker ?? false);
    const [consentSigned, setConsentSigned] = useState(mr?.consentSigned ?? false);
    const [notes, setNotes] = useState(mr?.additionalNotes ?? "");

    const handleSubmit = async () => {
        if (!fullName.trim()) return;
        await onSubmit({
            fullName: fullName.trim(),
            email: email || undefined,
            phone: phone || undefined,
            address: address || undefined,
            occupation: occupation || undefined,
            skinPhototype: (skinPhototype as SkinPhototype) || undefined,
            referredBy: referredBy || undefined,
            personalPathologicalHistory: personalHistory || undefined,
            familyDermatologicalHistory: familyHistory || undefined,
            knownAllergies: allergies || undefined,
            currentMedications: medications || undefined,
            isAtopic, hasPhotodermatosis: hasPhoto, smoker, consentSigned,
            additionalNotes: notes || undefined,
        });
    };

    return (
        <div className="pf-container">
            <h3 className="pf-title">{t("patients.editPatient")}</h3>
            {error && <p className="pf-error">{error}</p>}

            <p className="pf-section-title">{t("patients.sectionPersonalData")}</p>
            <div className="pf-grid">
                <div className="pf-field pf-grid--full">
                    <label className="pf-label">{t("patients.colName")} *</label>
                    <input className="pf-input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.fieldEmail")}</label>
                    <input type="email" className="pf-input" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.fieldPhone")}</label>
                    <input className="pf-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="pf-field pf-grid--full">
                    <label className="pf-label">{t("patients.fieldAddress")}</label>
                    <input className="pf-input" value={address} onChange={(e) => setAddress(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.fieldOccupation")}</label>
                    <input className="pf-input" value={occupation} onChange={(e) => setOccupation(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.colPhototype")}</label>
                    <select className="pf-input" value={skinPhototype} onChange={(e) => setSkinPhototype(e.target.value as SkinPhototype)}>
                        <option value="">-</option>
                        {PHOTOTYPES.map((pt) => <option key={pt} value={pt}>Fitzpatrick {pt.replace("Type", "")}</option>)}
                    </select>
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.referredBy")}</label>
                    <input className="pf-input" value={referredBy} onChange={(e) => setReferredBy(e.target.value)} />
                </div>
            </div>

            {mr && (
                <>
                    <p className="pf-section-title pf-section-title--spaced">{t("patients.sectionMedicalRecord")}</p>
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
                        <div className="pf-field pf-grid--full">
                            <label className="pf-label">{t("patients.additionalNotes")}</label>
                            <textarea className="pf-input pf-textarea" value={notes} onChange={(e) => setNotes(e.target.value)} />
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
                </>
            )}

            <div className="pf-actions">
                <button type="button" className="btn btn--outline" onClick={onCancel} disabled={saving}>{t("patients.cancel")}</button>
                <button type="button" className="btn btn--primary" onClick={handleSubmit} disabled={saving || !fullName.trim()}>
                    {saving ? t("patients.saving") : t("patients.saveChanges")}
                </button>
            </div>
        </div>
    );
}