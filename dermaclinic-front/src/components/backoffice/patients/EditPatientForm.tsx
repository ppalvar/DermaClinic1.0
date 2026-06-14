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

const PHOTOTYPES: SkinPhototype[] = ["TypeI","TypeII","TypeIII","TypeIV","TypeV","TypeVI"];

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

    const inputStyle: React.CSSProperties = { padding: "0.45rem 0.65rem", border: "1px solid rgba(0,0,0,0.15)", borderRadius: 6, fontSize: "var(--text-sm)", width: "100%" };
    const labelStyle: React.CSSProperties = { fontSize: "var(--text-xs)", fontWeight: 600, color: "rgba(44,44,44,0.6)" };
    const fieldStyle: React.CSSProperties = { display: "flex", flexDirection: "column", gap: "0.2rem", marginBottom: "0.8rem" };
    const sectionTitle: React.CSSProperties = { fontWeight: 700, fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-primary)", margin: "0 0 0.7rem" };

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
        <div style={{ maxHeight: "80vh", overflowY: "auto", padding: "0.2rem" }}>
            <h3 style={{ margin: "0 0 1rem" }}>{t("patients.editPatient")}</h3>
            {error && <p style={{ color: "var(--color-danger)", marginBottom: "0.8rem" }}>{error}</p>}

            <p style={sectionTitle}>{t("patients.sectionPersonalData")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
                <div style={{ ...fieldStyle, gridColumn: "1/-1" }}>
                    <label style={labelStyle}>{t("patients.colName")} *</label>
                    <input style={inputStyle} value={fullName} onChange={e => setFullName(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.fieldEmail")}</label>
                    <input type="email" style={inputStyle} value={email} onChange={e => setEmail(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.fieldPhone")}</label>
                    <input style={inputStyle} value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div style={{ ...fieldStyle, gridColumn: "1/-1" }}>
                    <label style={labelStyle}>{t("patients.fieldAddress")}</label>
                    <input style={inputStyle} value={address} onChange={e => setAddress(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.fieldOccupation")}</label>
                    <input style={inputStyle} value={occupation} onChange={e => setOccupation(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.colPhototype")}</label>
                    <select style={inputStyle} value={skinPhototype} onChange={e => setSkinPhototype(e.target.value as SkinPhototype)}>
                        <option value="">-</option>
                        {PHOTOTYPES.map(pt => <option key={pt} value={pt}>Fitzpatrick {pt.replace("Type","")}</option>)}
                    </select>
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.referredBy")}</label>
                    <input style={inputStyle} value={referredBy} onChange={e => setReferredBy(e.target.value)} />
                </div>
            </div>

            {mr && (
                <>
                    <p style={{ ...sectionTitle, marginTop: "1rem" }}>{t("patients.sectionMedicalRecord")}</p>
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
                        <div style={{ ...fieldStyle, gridColumn: "1/-1" }}>
                            <label style={labelStyle}>{t("patients.additionalNotes")}</label>
                            <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 50 }} value={notes} onChange={e => setNotes(e.target.value)} />
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: "1.2rem", flexWrap: "wrap", margin: "0.4rem 0 0.8rem" }}>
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
                </>
            )}

            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end", marginTop: "0.5rem" }}>
                <button type="button" className="btn btn--outline" onClick={onCancel} disabled={saving}>{t("patients.cancel")}</button>
                <button type="button" className="btn btn--primary" onClick={handleSubmit} disabled={saving || !fullName.trim()}>
                    {saving ? t("patients.saving") : t("patients.saveChanges")}
                </button>
            </div>
        </div>
    );
}