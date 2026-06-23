import { useState } from "react";
import { useTranslation } from "react-i18next";
import type { CreatePatientPayload, DocumentType, BiologicalSex, SkinPhototype } from "../../../types/clinical";

interface Props {
    onSubmit: (payload: CreatePatientPayload) => Promise<void>;
    onCancel: () => void;
    saving: boolean;
    error: string | null;
}

const DOC_TYPES: DocumentType[] = ["CI", "Passport", "ForeignDNI", "Other"];
const BIO_SEX: BiologicalSex[] = ["Male", "Female", "Other"];
const PHOTOTYPES: SkinPhototype[] = ["TypeI", "TypeII", "TypeIII", "TypeIV", "TypeV", "TypeVI"];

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
        <div className="pf-container">
            <h3 className="pf-title">{t("patients.newPatient")}</h3>
            {error && <p className="pf-error">{error}</p>}

            <p className="pf-section-title">{t("patients.sectionPersonalData")}</p>
            <div className="pf-grid">
                <div className="pf-field">
                    <label className="pf-label">{t("patients.colDocument")} *</label>
                    <select className="pf-input" value={documentType} onChange={(e) => setDocumentType(e.target.value as DocumentType)}>
                        {DOC_TYPES.map((d) => <option key={d} value={d}>{t(`patients.documentType_${d}`)}</option>)}
                    </select>
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.documentNumber")} *</label>
                    <input className="pf-input" value={documentNumber} onChange={(e) => setDocumentNumber(e.target.value)} />
                </div>
                <div className="pf-field pf-grid--full">
                    <label className="pf-label">{t("patients.colName")} *</label>
                    <input className="pf-input" value={fullName} onChange={(e) => setFullName(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.dateOfBirth")} *</label>
                    <input type="date" className="pf-input" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.colSex")}</label>
                    <select className="pf-input" value={biologicalSex} onChange={(e) => setBiologicalSex(e.target.value as BiologicalSex)}>
                        {BIO_SEX.map((s) => <option key={s} value={s}>{t(`patients.sex_${s}`)}</option>)}
                    </select>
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

            <label className="pf-mr-toggle">
                <input type="checkbox" checked={createMR} onChange={(e) => setCreateMR(e.target.checked)} />
                {t("patients.alsoStartHistory")}
            </label>

            {createMR && (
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
                            <input className="pf-input" value={currentMeds} onChange={(e) => setCurrentMeds(e.target.value)} />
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
                <button type="button" className="btn btn--primary" onClick={handleSubmit} disabled={saving || !isValid}>
                    {saving ? t("patients.saving") : t("patients.createPatient")}
                </button>
            </div>
        </div>
    );
}