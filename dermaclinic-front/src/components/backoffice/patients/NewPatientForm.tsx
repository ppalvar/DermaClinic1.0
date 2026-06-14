import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { CreatePatientPayload, DocumentType, BiologicalSex, SkinPhototype } from "../../../types/clinical";

interface Props {
    onSubmit: (payload: CreatePatientPayload) => Promise<void>;
    onCancel: () => void;
    saving: boolean;
    error: string | null;
}

const DOC_TYPES: DocumentType[] = ["CI","Passport","ForeignDNI","Other"];
const BIO_SEX: BiologicalSex[] = ["Male","Female","Other"];
const PHOTOTYPES: SkinPhototype[] = ["TypeI","TypeII","TypeIII","TypeIV","TypeV","TypeVI"];

export default function NewPatientForm({ onSubmit, onCancel, saving, error }: Props) {
    const { t } = useTranslation();

    const [documentNumber, setDocumentNumber] = useState("");
    const [documentType, setDocumentType] = useState<DocumentType>("CI");
    const [fullName, setFullName] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");
    const [biologicalSex, setBiologicalSex] = useState<BiologicalSex>("Female");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [occupation, setOccupation] = useState("");
    const [skinPhototype, setSkinPhototype] = useState<SkinPhototype | "">("");
    const [referredBy, setReferredBy] = useState("");
    const [createMR, setCreateMR] = useState(false);
    const [allergies, setAllergies] = useState("");
    const [personalHistory, setPersonalHistory] = useState("");
    const [familyHistory, setFamilyHistory] = useState("");
    const [currentMeds, setCurrentMeds] = useState("");
    const [isAtopic, setIsAtopic] = useState(false);
    const [hasPhoto, setHasPhoto] = useState(false);
    const [smoker, setSmoker] = useState(false);
    const [consentSigned, setConsentSigned] = useState(false);

    const inputStyle: React.CSSProperties = { padding: "0.45rem 0.65rem", border: "1px solid rgba(0,0,0,0.15)", borderRadius: 6, fontSize: "var(--text-sm)", width: "100%" };
    const labelStyle: React.CSSProperties = { fontSize: "var(--text-xs)", fontWeight: 600, color: "rgba(44,44,44,0.6)" };
    const fieldStyle: React.CSSProperties = { display: "flex", flexDirection: "column", gap: "0.2rem", marginBottom: "0.7rem" };
    const sectionTitle: React.CSSProperties = { fontWeight: 700, fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-primary)", margin: "0.8rem 0 0.6rem" };

    const isValid = documentNumber.trim() && fullName.trim() && dateOfBirth;

    const handleSubmit = async () => {
        if (!isValid) return;
        await onSubmit({
            documentNumber: documentNumber.trim(),
            documentType,
            fullName: fullName.trim(),
            dateOfBirth,
            biologicalSex,
            email: email || undefined,
            phone: phone || undefined,
            address: address || undefined,
            occupation: occupation || undefined,
            skinPhototype: (skinPhototype as SkinPhototype) || undefined,
            referredBy: referredBy || undefined,
            createMedicalRecord: createMR,
            knownAllergies: allergies || undefined,
            personalPathologicalHistory: personalHistory || undefined,
            familyDermatologicalHistory: familyHistory || undefined,
            currentMedications: currentMeds || undefined,
            isAtopic, hasPhotodermatosis: hasPhoto, smoker, consentSigned,
        });
    };

    return (
        <div style={{ maxHeight: "80vh", overflowY: "auto", padding: "0.2rem" }}>
            <h3 style={{ margin: "0 0 1rem" }}>{t("patients.newPatient")}</h3>
            {error && <p style={{ color: "var(--color-danger)", marginBottom: "0.8rem" }}>{error}</p>}

            <p style={sectionTitle}>{t("patients.sectionPersonalData")}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.colDocument")} *</label>
                    <select style={inputStyle} value={documentType} onChange={e => setDocumentType(e.target.value as DocumentType)}>
                        {DOC_TYPES.map(d => <option key={d} value={d}>{t(`patients.documentType_${d}`)}</option>)}
                    </select>
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.documentNumber")} *</label>
                    <input style={inputStyle} value={documentNumber} onChange={e => setDocumentNumber(e.target.value)} />
                </div>
                <div style={{ ...fieldStyle, gridColumn: "1/-1" }}>
                    <label style={labelStyle}>{t("patients.colName")} *</label>
                    <input style={inputStyle} value={fullName} onChange={e => setFullName(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.dateOfBirth")} *</label>
                    <input type="date" style={inputStyle} value={dateOfBirth} onChange={e => setDateOfBirth(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.colSex")}</label>
                    <select style={inputStyle} value={biologicalSex} onChange={e => setBiologicalSex(e.target.value as BiologicalSex)}>
                        {BIO_SEX.map(s => <option key={s} value={s}>{t(`patients.sex_${s}`)}</option>)}
                    </select>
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

            <label style={{ fontSize: "var(--text-sm)", display: "flex", gap: "0.5rem", alignItems: "center", margin: "0.5rem 0 0.2rem", cursor: "pointer" }}>
                <input type="checkbox" checked={createMR} onChange={e => setCreateMR(e.target.checked)} />
                {t("patients.alsoStartHistory")}
            </label>

            {createMR && (
                <>
                    <p style={sectionTitle}>{t("patients.sectionMedicalRecord")}</p>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" }}>
                        <div style={fieldStyle}>
                            <label style={labelStyle}>{t("patients.personalHistory")}</label>
                            <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 55 }} value={personalHistory} onChange={e => setPersonalHistory(e.target.value)} />
                        </div>
                        <div style={fieldStyle}>
                            <label style={labelStyle}>{t("patients.familyHistory")}</label>
                            <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 55 }} value={familyHistory} onChange={e => setFamilyHistory(e.target.value)} />
                        </div>
                        <div style={fieldStyle}>
                            <label style={labelStyle}>{t("patients.knownAllergies")}</label>
                            <input style={inputStyle} value={allergies} onChange={e => setAllergies(e.target.value)} />
                        </div>
                        <div style={fieldStyle}>
                            <label style={labelStyle}>{t("patients.currentMedications")}</label>
                            <input style={inputStyle} value={currentMeds} onChange={e => setCurrentMeds(e.target.value)} />
                        </div>
                    </div>
                    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", margin: "0.4rem 0 0.6rem" }}>
                        {[["isAtopic", isAtopic, setIsAtopic, "atopic"],["hasPhoto", hasPhoto, setHasPhoto, "photodermatosis"],["smoker", smoker, setSmoker, "smoker"],["consent", consentSigned, setConsentSigned, "consentSigned"]] .map(([, val, setter, key]) => (
                            <label key={key as string} style={{ fontSize: "var(--text-sm)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
                                <input type="checkbox" checked={val as boolean} onChange={e => (setter as (v: boolean) => void)(e.target.checked)} />
                                {t(`patients.${key}`)}
                            </label>
                        ))}
                    </div>
                </>
            )}

            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end", marginTop: "0.8rem" }}>
                <button type="button" className="btn btn--outline" onClick={onCancel} disabled={saving}>{t("patients.cancel")}</button>
                <button type="button" className="btn btn--primary" onClick={handleSubmit} disabled={saving || !isValid}>
                    {saving ? t("patients.saving") : t("patients.createPatient")}
                </button>
            </div>
        </div>
    );
}