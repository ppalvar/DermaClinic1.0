import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getMedications, getDiagnosisCatalog, createVisit, uploadStudyImage } from "../../../services/clinicalHistoryService";
import ExpandableImage from "../../shared/ExpandableImage";
import type {
    CreateVisitPayload, Medication, DiagnosisCatalogEntry,
    VisitType, TreatmentRoute, StudyType, DiagnosisType,
    BodyZone, PrimaryLesionType, SecondaryLesionType, LesionDistribution,
} from "../../../types/clinical";

interface NewVisitFormProps {
    medicalRecordId: number;
    onSubmit: (payload: CreateVisitPayload) => Promise<void>;
    onCancel: () => void;
    saving: boolean;
    error: string | null;
}

const VISIT_TYPES: VisitType[] = ["FirstConsultation", "FollowUp", "Procedure", "Emergency"];
const ROUTES: TreatmentRoute[] = ["Topical", "Oral", "Injectable", "Intralesional", "Other"];
const STUDY_TYPES: StudyType[] = ["Biopsy", "LabTest", "Culture", "Dermoscopy", "ImageFile", "PatchTest", "WoodLamp", "Other"];
const DIAGNOSIS_TYPES: DiagnosisType[] = ["Presumptive", "Confirmed"];
const BODY_ZONES: BodyZone[] = ["Face", "Scalp", "Neck", "Chest", "Back", "Abdomen", "UpperLimbs", "LowerLimbs", "PalmsSoles", "Nails", "Mucosa", "Genitalia", "Generalised", "Other"];
const PRIMARY_LESIONS: PrimaryLesionType[] = ["None", "Macule", "Patch", "Papule", "Plaque", "Nodule", "Tumor", "Vesicle", "Bulla", "Pustule", "Wheal", "Cyst"];
const SECONDARY_LESIONS: SecondaryLesionType[] = ["None", "Scale", "Crust", "Erosion", "Excoriation", "Ulcer", "Fissure", "Lichenification", "Scar", "Keloid", "Atrophy", "Pigmentation"];
const DISTRIBUTIONS: LesionDistribution[] = ["Localised", "Disseminated", "Symmetric", "Asymmetric", "Dermatomal", "Linear", "Annular", "Follicular", "Generalised"];

interface StudyImageState {
    file: File | null;
    preview: string | null;
    uploading: boolean;
    uploadedUrl: string | null;
}

export default function NewVisitForm({ medicalRecordId, onSubmit, onCancel, saving, error }: NewVisitFormProps) {
    const { t } = useTranslation();
    const today = new Date().toISOString().slice(0, 10);

    const [visitType, setVisitType] = useState<VisitType>("FirstConsultation");
    const [visitDate, setVisitDate] = useState(today);
    const [chiefComplaint, setChiefComplaint] = useState("");
    const [symptomDuration, setSymptomDuration] = useState("");
    const [evolutionNotes, setEvolutionNotes] = useState("");
    const [generalExam, setGeneralExam] = useState("");
    const [dermoscopy, setDermoscopy] = useState("");
    const [plan, setPlan] = useState("");
    const [nextConsultationDate, setNextConsultationDate] = useState("");

    const [findings, setFindings] = useState<{
        bodyZone: BodyZone; primaryLesion: PrimaryLesionType; secondaryLesion: SecondaryLesionType;
        distribution: LesionDistribution; color: string; size: string; morphology: string;
        surface: string; isPruriginous: boolean; isPainful: boolean; notes: string;
    }[]>([]);

    const [diagnoses, setDiagnoses] = useState<{ catalogId: number; type: DiagnosisType; isPrimary: boolean; notes: string }[]>([]);
    const [treatments, setTreatments] = useState<{ medicationId?: number; freeText?: string; dose: string; frequency: string; durationDays?: number; route: TreatmentRoute; instructions?: string }[]>([]);
    const [studies, setStudies] = useState<{ studyType: StudyType; name: string; notes?: string }[]>([]);
    const [studyImages, setStudyImages] = useState<Record<number, StudyImageState>>({});

    const [medications, setMedications] = useState<Medication[]>([]);
    const [catalog, setCatalog] = useState<DiagnosisCatalogEntry[]>([]);

    useEffect(() => {
        getMedications().then(setMedications).catch(() => {});
        getDiagnosisCatalog().then(setCatalog).catch(() => {});
    }, []);

    const handleImageChange = (studyIdx: number, e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        if (!file) return;
        const preview = URL.createObjectURL(file);
        setStudyImages((prev) => ({ ...prev, [studyIdx]: { file, preview, uploading: false, uploadedUrl: null } }));
    };

    const fileToBase64 = (file: File): Promise<string> =>
        new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                resolve(result.split(",")[1] ?? result);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });

    const handleSubmit = async () => {
        if (!chiefComplaint.trim()) return;

        const payload: CreateVisitPayload = {
            medicalRecordId,
            visitDate,
            visitType,
            chiefComplaint: chiefComplaint.trim(),
            symptomDuration: symptomDuration || undefined,
            evolutionNotes: evolutionNotes || undefined,
            generalExamination: generalExam || undefined,
            dermoscopicFindings: dermoscopy || undefined,
            assessmentAndPlan: plan || undefined,
            nextConsultationDate: nextConsultationDate || undefined,
            findings: findings.map((f) => ({
                bodyZone: f.bodyZone, primaryLesion: f.primaryLesion, secondaryLesion: f.secondaryLesion,
                distribution: f.distribution, color: f.color || undefined, size: f.size || undefined,
                morphology: f.morphology || undefined, surface: f.surface || undefined,
                isPruriginous: f.isPruriginous, isPainful: f.isPainful, notes: f.notes || undefined,
            })),
            diagnoses: diagnoses.map((d) => ({
                diagnosisCatalogId: d.catalogId, diagnosisType: d.type,
                isPrimary: d.isPrimary, notes: d.notes || undefined,
            })),
            treatments: treatments.map((tr) => ({
                medicationId: tr.medicationId, freeTextMedication: tr.freeText,
                dose: tr.dose, frequency: tr.frequency, durationDays: tr.durationDays,
                route: tr.route, instructions: tr.instructions,
            })),
            studies: studies.map((s) => ({ studyType: s.studyType, name: s.name, notes: s.notes })),
        };

        const hasImages = studies.some((_, i) => studyImages[i]?.file != null);

        if (!hasImages) {
            await onSubmit(payload);
            return;
        }

        // Has images: create visit first, then upload images, then reload
        const savedVisit = await createVisit(medicalRecordId, payload);

        const uploadPromises = studies.map(async (_s, i) => {
            const imgData = studyImages[i];
            if (!imgData?.file || !savedVisit.studies[i]) return;
            const study = savedVisit.studies[i];
            setStudyImages((prev) => ({ ...prev, [i]: { ...prev[i], uploading: true } }));
            try {
                const base64 = await fileToBase64(imgData.file);
                await uploadStudyImage(study.id, base64, imgData.file.name, imgData.file.type);
            } finally {
                setStudyImages((prev) => ({ ...prev, [i]: { ...prev[i], uploading: false } }));
            }
        });
        await Promise.all(uploadPromises);
        window.location.reload();
    };

    const addFinding = () => setFindings((f) => [...f, {
        bodyZone: "Face", primaryLesion: "None", secondaryLesion: "None",
        distribution: "Localised", color: "", size: "", morphology: "",
        surface: "", isPruriginous: false, isPainful: false, notes: ""
    }]);
    const removeFinding = (i: number) => setFindings((f) => f.filter((_, idx) => idx !== i));

    const addDiagnosis = () => {
        if (catalog.length === 0) return;
        setDiagnoses((d) => [...d, { catalogId: catalog[0].id, type: "Presumptive", isPrimary: diagnoses.length === 0, notes: "" }]);
    };
    const removeDiagnosis = (i: number) => setDiagnoses((d) => d.filter((_, idx) => idx !== i));

    const addTreatment = () => setTreatments((tr) => [...tr, { dose: "", frequency: "", route: "Topical" }]);
    const removeTreatment = (i: number) => setTreatments((tr) => tr.filter((_, idx) => idx !== i));

    const addStudy = () => setStudies((s) => [...s, { studyType: "LabTest", name: "" }]);
    const removeStudy = (i: number) => {
        setStudies((s) => s.filter((_, idx) => idx !== i));
        setStudyImages((prev) => { const next = { ...prev }; delete next[i]; return next; });
    };

    const updateFinding = (i: number, patch: Partial<typeof findings[number]>) =>
        setFindings((fs) => fs.map((x, idx) => idx === i ? { ...x, ...patch } : x));
    const updateDiagnosis = (i: number, patch: Partial<typeof diagnoses[number]>) =>
        setDiagnoses((dx) => dx.map((x, idx) => idx === i ? { ...x, ...patch } : x));
    const updateTreatment = (i: number, patch: Partial<typeof treatments[number]>) =>
        setTreatments((ts) => ts.map((x, idx) => idx === i ? { ...x, ...patch } : x));
    const updateStudy = (i: number, patch: Partial<typeof studies[number]>) =>
        setStudies((ss) => ss.map((x, idx) => idx === i ? { ...x, ...patch } : x));

    return (
        <div className="pf-visit-container">
            <h3 className="pf-visit-title">{t("patients.newVisitTitle")}</h3>
            {error && <p className="pf-error">{error}</p>}

            {/* Basic info */}
            <div className="pf-section">
                <p className="pf-section-title">{t("patients.sectionBasic")}</p>
                <div className="pf-grid">
                    <div className="pf-field">
                        <label className="pf-label">{t("patients.visitTypeLabel")} *</label>
                        <select className="pf-input" value={visitType} onChange={(e) => setVisitType(e.target.value as VisitType)}>
                            {VISIT_TYPES.map((vt) => <option key={vt} value={vt}>{t(`patients.visitType_${vt}`)}</option>)}
                        </select>
                    </div>
                    <div className="pf-field">
                        <label className="pf-label">{t("patients.visitDateLabel")} *</label>
                        <input type="date" className="pf-input" value={visitDate} onChange={(e) => setVisitDate(e.target.value)} />
                    </div>
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.chiefComplaint")} *</label>
                    <textarea className="pf-input pf-textarea" value={chiefComplaint} onChange={(e) => setChiefComplaint(e.target.value)} />
                </div>
                <div className="pf-grid">
                    <div className="pf-field">
                        <label className="pf-label">{t("patients.symptomDuration")}</label>
                        <input className="pf-input" value={symptomDuration} onChange={(e) => setSymptomDuration(e.target.value)} />
                    </div>
                    <div className="pf-field">
                        <label className="pf-label">{t("patients.evolutionNotes")}</label>
                        <input className="pf-input" value={evolutionNotes} onChange={(e) => setEvolutionNotes(e.target.value)} />
                    </div>
                </div>
            </div>

            {/* Examination */}
            <div className="pf-section">
                <p className="pf-section-title">{t("patients.sectionExamination")}</p>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.generalExamination")}</label>
                    <textarea className="pf-input pf-textarea" value={generalExam} onChange={(e) => setGeneralExam(e.target.value)} />
                </div>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.dermoscopicFindings")}</label>
                    <textarea className="pf-input pf-textarea" value={dermoscopy} onChange={(e) => setDermoscopy(e.target.value)} />
                </div>
            </div>

            {/* Lesion Findings */}
            <div className="pf-section">
                <div className="pf-section-header">
                    <p className="pf-section-title" style={{ margin: 0 }}>{t("patients.sectionLesionFindings")}</p>
                    <button type="button" className="bo-btn-icon bo-btn-icon--primary" onClick={addFinding} style={{ fontSize: "var(--text-xs)" }}>
                        + {t("patients.addFinding")}
                    </button>
                </div>
                {findings.map((f, i) => (
                    <div key={i} className="pf-card">
                        <button type="button" className="bo-btn-icon bo-btn-icon--danger pf-card__remove" onClick={() => removeFinding(i)}>
                            <i className="bi bi-trash"></i>
                        </button>
                        <div className="pf-grid">
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.bodyZoneLabel")}</label>
                                <select className="pf-input" value={f.bodyZone} onChange={(e) => updateFinding(i, { bodyZone: e.target.value as BodyZone })}>
                                    {BODY_ZONES.map((bz) => <option key={bz} value={bz}>{t(`patients.bodyZone_${bz}`)}</option>)}
                                </select>
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.distributionLabel")}</label>
                                <select className="pf-input" value={f.distribution} onChange={(e) => updateFinding(i, { distribution: e.target.value as LesionDistribution })}>
                                    {DISTRIBUTIONS.map((d) => <option key={d} value={d}>{t(`patients.distribution_${d}`)}</option>)}
                                </select>
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.primaryLesionLabel")}</label>
                                <select className="pf-input" value={f.primaryLesion} onChange={(e) => updateFinding(i, { primaryLesion: e.target.value as PrimaryLesionType })}>
                                    {PRIMARY_LESIONS.map((pl) => <option key={pl} value={pl}>{t(`patients.primaryLesion_${pl}`)}</option>)}
                                </select>
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.secondaryLesionLabel")}</label>
                                <select className="pf-input" value={f.secondaryLesion} onChange={(e) => updateFinding(i, { secondaryLesion: e.target.value as SecondaryLesionType })}>
                                    {SECONDARY_LESIONS.map((sl) => <option key={sl} value={sl}>{t(`patients.secondaryLesion_${sl}`)}</option>)}
                                </select>
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.colorLabel")}</label>
                                <input className="pf-input" value={f.color} onChange={(e) => updateFinding(i, { color: e.target.value })} />
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.sizeLabel")}</label>
                                <input className="pf-input" value={f.size} onChange={(e) => updateFinding(i, { size: e.target.value })} />
                            </div>
                        </div>
                        <div className="pf-checkbox-row">
                            <label className="pf-checkbox-label" style={{ fontSize: "var(--text-xs)" }}>
                                <input type="checkbox" checked={f.isPruriginous} onChange={(e) => updateFinding(i, { isPruriginous: e.target.checked })} />
                                {t("patients.pruriginous")}
                            </label>
                            <label className="pf-checkbox-label" style={{ fontSize: "var(--text-xs)" }}>
                                <input type="checkbox" checked={f.isPainful} onChange={(e) => updateFinding(i, { isPainful: e.target.checked })} />
                                {t("patients.painful")}
                            </label>
                        </div>
                        <div className="pf-field">
                            <label className="pf-label">{t("patients.findingNotes")}</label>
                            <input className="pf-input" value={f.notes} onChange={(e) => updateFinding(i, { notes: e.target.value })} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Diagnoses */}
            <div className="pf-section">
                <div className="pf-section-header">
                    <p className="pf-section-title" style={{ margin: 0 }}>{t("patients.sectionDiagnoses")}</p>
                    <button type="button" className="bo-btn-icon bo-btn-icon--primary" onClick={addDiagnosis} style={{ fontSize: "var(--text-xs)" }}>
                        + {t("patients.addDiagnosis")}
                    </button>
                </div>
                {diagnoses.map((d, i) => (
                    <div key={i} className="pf-card">
                        <button type="button" className="bo-btn-icon bo-btn-icon--danger pf-card__remove" onClick={() => removeDiagnosis(i)}>
                            <i className="bi bi-trash"></i>
                        </button>
                        <div className="pf-grid">
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.diagnosis")}</label>
                                <select className="pf-input" value={d.catalogId} onChange={(e) => updateDiagnosis(i, { catalogId: +e.target.value })}>
                                    {catalog.map((c) => <option key={c.id} value={c.id}>{c.name}{c.icdCode ? ` (${c.icdCode})` : ""}</option>)}
                                </select>
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.diagnosisTypeLabel")}</label>
                                <select className="pf-input" value={d.type} onChange={(e) => updateDiagnosis(i, { type: e.target.value as DiagnosisType })}>
                                    {DIAGNOSIS_TYPES.map((dt) => <option key={dt} value={dt}>{t(`patients.diagnosisType_${dt}`)}</option>)}
                                </select>
                            </div>
                        </div>
                        <div className="pf-checkbox-row">
                            <label className="pf-checkbox-label" style={{ fontSize: "var(--text-xs)" }}>
                                <input type="checkbox" checked={d.isPrimary} onChange={(e) => updateDiagnosis(i, { isPrimary: e.target.checked })} />
                                {t("patients.isPrimary")}
                            </label>
                        </div>
                    </div>
                ))}
            </div>

            {/* Treatments */}
            <div className="pf-section">
                <div className="pf-section-header">
                    <p className="pf-section-title" style={{ margin: 0 }}>{t("patients.sectionTreatments")}</p>
                    <button type="button" className="bo-btn-icon bo-btn-icon--primary" onClick={addTreatment} style={{ fontSize: "var(--text-xs)" }}>
                        + {t("patients.addTreatment")}
                    </button>
                </div>
                {treatments.map((tr, i) => (
                    <div key={i} className="pf-card">
                        <button type="button" className="bo-btn-icon bo-btn-icon--danger pf-card__remove" onClick={() => removeTreatment(i)}>
                            <i className="bi bi-trash"></i>
                        </button>
                        <div className="pf-field">
                            <label className="pf-label">{t("patients.medication")}</label>
                            <select
                                className="pf-input"
                                value={tr.medicationId ?? "free"}
                                onChange={(e) => updateTreatment(i, {
                                    medicationId: e.target.value !== "free" ? +e.target.value : undefined,
                                    freeText: e.target.value === "free" ? tr.freeText : undefined,
                                })}
                            >
                                <option value="free">{t("patients.freeTextMed")}</option>
                                {medications.map((m) => <option key={m.id} value={m.id}>{m.genericName}{m.commercialName ? ` (${m.commercialName})` : ""}</option>)}
                            </select>
                        </div>
                        {!tr.medicationId && (
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.freeTextMed")}</label>
                                <input className="pf-input" value={tr.freeText ?? ""} onChange={(e) => updateTreatment(i, { freeText: e.target.value })} />
                            </div>
                        )}
                        <div className="pf-grid">
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.dose")} *</label>
                                <input className="pf-input" value={tr.dose} onChange={(e) => updateTreatment(i, { dose: e.target.value })} />
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.frequency")} *</label>
                                <input className="pf-input" value={tr.frequency} onChange={(e) => updateTreatment(i, { frequency: e.target.value })} />
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.route")}</label>
                                <select className="pf-input" value={tr.route} onChange={(e) => updateTreatment(i, { route: e.target.value as TreatmentRoute })}>
                                    {ROUTES.map((r) => <option key={r} value={r}>{t(`patients.route_${r}`)}</option>)}
                                </select>
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.durationDays")}</label>
                                <input type="number" className="pf-input" value={tr.durationDays ?? ""} onChange={(e) => updateTreatment(i, { durationDays: e.target.value ? +e.target.value : undefined })} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Studies */}
            <div className="pf-section">
                <div className="pf-section-header">
                    <p className="pf-section-title" style={{ margin: 0 }}>{t("patients.sectionStudies")}</p>
                    <button type="button" className="bo-btn-icon bo-btn-icon--primary" onClick={addStudy} style={{ fontSize: "var(--text-xs)" }}>
                        + {t("patients.addStudy")}
                    </button>
                </div>
                {studies.map((s, i) => (
                    <div key={i} className="pf-card">
                        <button type="button" className="bo-btn-icon bo-btn-icon--danger pf-card__remove" onClick={() => removeStudy(i)}>
                            <i className="bi bi-trash"></i>
                        </button>
                        <div className="pf-grid">
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.studyTypeLabel")}</label>
                                <select className="pf-input" value={s.studyType} onChange={(e) => updateStudy(i, { studyType: e.target.value as StudyType })}>
                                    {STUDY_TYPES.map((st) => <option key={st} value={st}>{t(`patients.studyType_${st}`)}</option>)}
                                </select>
                            </div>
                            <div className="pf-field">
                                <label className="pf-label">{t("patients.studyName")} *</label>
                                <input className="pf-input" value={s.name} onChange={(e) => updateStudy(i, { name: e.target.value })} />
                            </div>
                        </div>
                        <div className="pf-field">
                            <label className="pf-label">{t("patients.studyImageLabel")}</label>
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                style={{ fontSize: "var(--text-xs)", padding: "0.3rem 0" }}
                                onChange={(e) => handleImageChange(i, e)}
                            />
                            {studyImages[i]?.uploading && (
                                <span className="pf-upload-hint">{t("patients.uploading")}</span>
                            )}
                            {studyImages[i]?.preview && !studyImages[i]?.uploading && (
                                <ExpandableImage src={studyImages[i].preview!} alt={s.name} />
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Next consultation date */}
            <div className="pf-section">
                <p className="pf-section-title">{t("patients.sectionNextConsultation")}</p>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.nextConsultationDate")}</label>
                    <input
                        type="date"
                        className="pf-input"
                        value={nextConsultationDate}
                        onChange={(e) => setNextConsultationDate(e.target.value)}
                    />
                </div>
            </div>

            {/* Plan */}
            <div className="pf-section">
                <p className="pf-section-title">{t("patients.sectionPlan")}</p>
                <div className="pf-field">
                    <label className="pf-label">{t("patients.assessmentAndPlan")}</label>
                    <textarea className="pf-input pf-textarea" style={{ minHeight: 80 }} value={plan} onChange={(e) => setPlan(e.target.value)} />
                </div>
            </div>

            {/* Actions */}
            <div className="pf-actions">
                <button type="button" className="btn btn--outline" onClick={onCancel} disabled={saving}>
                    {t("patients.cancel")}
                </button>
                <button type="button" className="btn btn--primary" onClick={handleSubmit} disabled={saving || !chiefComplaint.trim()}>
                    {saving ? t("patients.saving") : t("patients.saveVisit")}
                </button>
            </div>
        </div>
    );
}