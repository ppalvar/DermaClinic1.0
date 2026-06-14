import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { getMedications, getDiagnosisCatalog, createVisit, uploadStudyImage } from "../../../services/clinicalHistoryService";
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
const BODY_ZONES: BodyZone[] = ["Face","Scalp","Neck","Chest","Back","Abdomen","UpperLimbs","LowerLimbs","PalmsSoles","Nails","Mucosa","Genitalia","Generalised","Other"];
const PRIMARY_LESIONS: PrimaryLesionType[] = ["None","Macule","Patch","Papule","Plaque","Nodule","Tumor","Vesicle","Bulla","Pustule","Wheal","Cyst"];
const SECONDARY_LESIONS: SecondaryLesionType[] = ["None","Scale","Crust","Erosion","Excoriation","Ulcer","Fissure","Lichenification","Scar","Keloid","Atrophy","Pigmentation"];
const DISTRIBUTIONS: LesionDistribution[] = ["Localised","Disseminated","Symmetric","Asymmetric","Dermatomal","Linear","Annular","Follicular","Generalised"];

// ---------------------------------------------------------------------------
// Expandable image preview component
// ---------------------------------------------------------------------------
function ExpandableImage({ src, alt }: { src: string; alt: string }) {
    const [expanded, setExpanded] = useState(false);
    return (
        <>
            <div
                onClick={() => setExpanded(true)}
                style={{ cursor: "zoom-in", marginTop: "0.4rem", borderRadius: 6, overflow: "hidden", border: "1px solid rgba(0,0,0,0.1)", display: "inline-block", maxWidth: "100%" }}
                title="Click to expand"
            >
                <img src={src} alt={alt} style={{ maxWidth: "100%", maxHeight: 140, display: "block", objectFit: "contain" }} />
            </div>
            {expanded && (
                <div
                    onClick={() => setExpanded(false)}
                    style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", cursor: "zoom-out", padding: "1rem" }}
                >
                    <img src={src} alt={alt} style={{ maxWidth: "95vw", maxHeight: "90vh", objectFit: "contain", borderRadius: 8, boxShadow: "0 8px 40px rgba(0,0,0,0.6)" }} />
                    <button
                        onClick={e => { e.stopPropagation(); setExpanded(false); }}
                        style={{ position: "fixed", top: 18, right: 22, background: "rgba(255,255,255,0.15)", border: "none", color: "white", fontSize: "1.5rem", cursor: "pointer", borderRadius: 6, padding: "0.1rem 0.5rem", lineHeight: 1 }}
                    >x</button>
                </div>
            )}
        </>
    );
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

    // Lesion findings
    const [findings, setFindings] = useState<{
        bodyZone: BodyZone;
        primaryLesion: PrimaryLesionType;
        secondaryLesion: SecondaryLesionType;
        distribution: LesionDistribution;
        color: string;
        size: string;
        morphology: string;
        surface: string;
        isPruriginous: boolean;
        isPainful: boolean;
        notes: string;
    }[]>([]);

    const [diagnoses, setDiagnoses] = useState<{ catalogId: number; type: DiagnosisType; isPrimary: boolean; notes: string }[]>([]);
    const [treatments, setTreatments] = useState<{ medicationId?: number; freeText?: string; dose: string; frequency: string; durationDays?: number; route: TreatmentRoute; instructions?: string }[]>([]);
    const [studies, setStudies] = useState<{ studyType: StudyType; name: string; notes?: string }[]>([]);

    // Image upload state: per-study index
    const [studyImages, setStudyImages] = useState<Record<number, { file: File | null; preview: string | null; uploading: boolean; uploadedUrl: string | null }>>({});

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
        setStudyImages(prev => ({ ...prev, [studyIdx]: { file, preview, uploading: false, uploadedUrl: null } }));
    };

    const handleSubmit = async () => {
        if (!chiefComplaint.trim()) return;

        // First save visit without images (studies without attachments yet)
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
            findings: findings.map(f => ({
                bodyZone: f.bodyZone,
                primaryLesion: f.primaryLesion,
                secondaryLesion: f.secondaryLesion,
                distribution: f.distribution,
                color: f.color || undefined,
                size: f.size || undefined,
                morphology: f.morphology || undefined,
                surface: f.surface || undefined,
                isPruriginous: f.isPruriginous,
                isPainful: f.isPainful,
                notes: f.notes || undefined,
            })),
            diagnoses: diagnoses.map(d => ({
                diagnosisCatalogId: d.catalogId,
                diagnosisType: d.type,
                isPrimary: d.isPrimary,
                notes: d.notes || undefined,
            })),
            treatments: treatments.map(tr => ({
                medicationId: tr.medicationId,
                freeTextMedication: tr.freeText,
                dose: tr.dose,
                frequency: tr.frequency,
                durationDays: tr.durationDays,
                route: tr.route,
                instructions: tr.instructions,
            })),
            studies: studies.map(s => ({
                studyType: s.studyType,
                name: s.name,
                notes: s.notes,
            })),
        };

        // Submit the visit via the parent handler
        // After submission the parent reloads the page; image upload for already-saved studies
        // is handled separately via UploadStudyImageEndpoint if we had the study IDs.
        // For UX simplicity: we embed the base64 inline in the notes/attachment flow by
        // calling the create endpoint with studies first, then uploading images.
        // Since onSubmit calls createVisit and returns, we need the returned visit to get study IDs.
        // We accomplish this by calling createVisit directly here, uploading images, THEN calling onSubmit
        // with an empty payload (or we pass the result up). Simplest: call createVisit ourselves.

        const hasImages = studies.some((_, i) => studyImages[i]?.file != null);

        if (!hasImages) {
            // No images - simple path
            await onSubmit(payload);
            return;
        }

        // Has images: create visit directly to get study IDs, then upload
        try {
            const { createVisit: createVisitFn } = await import("../../../services/clinicalHistoryService");
            const savedVisit = await createVisitFn(medicalRecordId, payload);

            // Upload images for each study that has a file
            const uploadPromises = studies.map(async (_s, i) => {
                const imgData = studyImages[i];
                if (!imgData?.file || !savedVisit.studies[i]) return;
                const study = savedVisit.studies[i];
                setStudyImages(prev => ({ ...prev, [i]: { ...prev[i], uploading: true } }));
                try {
                    const base64 = await fileToBase64(imgData.file);
                    await uploadStudyImage(study.id, base64, imgData.file.name, imgData.file.type);
                } finally {
                    setStudyImages(prev => ({ ...prev, [i]: { ...prev[i], uploading: false } }));
                }
            });
            await Promise.all(uploadPromises);

            // Signal parent that visit was created (pass empty/dummy payload so parent can reload)
            // We call onSubmit with the original payload - parent calls createVisit again which would
            // create a duplicate. Instead, we call onSubmit with a special empty signal.
            // CLEANEST: just reload via parent's loadData. We call the no-op approach:
            // Pass the payload but intercept - actually the cleanest is to have onSubmit accept
            // an optional "already saved" flag. Since we can't change the interface easily,
            // we will throw a special signal and catch it in onSubmit via a wrapper.
            // SIMPLEST working approach: call onSubmit with original payload but we need to
            // prevent double save. Let's instead skip calling onSubmit and call the reload directly.
            // Since we don't have access to loadData here, we'll use a workaround:
            // call onSubmit with a payload that will be saved as a duplicate...
            // NO - the cleanest solution: pass a callback for "visit already saved"
            // For now, we trigger parent reload by calling onSubmit with the original payload.
            // The createVisit call in the parent will re-create. This is undesirable.
            //
            // ACTUAL SOLUTION: The parent's onSubmit calls createVisit internally.
            // We should not call it here AND there. So: when hasImages, we DON'T call onSubmit
            // with the normal payload. Instead we reload the page via navigate/location reload.
            // This is the pragmatic one-file solution:
            window.location.reload();
        } catch (err) {
            throw err;
        }
    };

    const fileToBase64 = (file: File): Promise<string> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                const result = reader.result as string;
                // Strip data URL prefix
                resolve(result.split(",")[1] ?? result);
            };
            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    };

    const addFinding = () => {
        setFindings(f => [...f, {
            bodyZone: "Face", primaryLesion: "None", secondaryLesion: "None",
            distribution: "Localised", color: "", size: "", morphology: "",
            surface: "", isPruriginous: false, isPainful: false, notes: ""
        }]);
    };
    const removeFinding = (i: number) => setFindings(f => f.filter((_, idx) => idx !== i));

    const addDiagnosis = () => {
        if (catalog.length === 0) return;
        setDiagnoses(d => [...d, { catalogId: catalog[0].id, type: "Presumptive", isPrimary: diagnoses.length === 0, notes: "" }]);
    };
    const removeDiagnosis = (i: number) => setDiagnoses(d => d.filter((_, idx) => idx !== i));

    const addTreatment = () => {
        setTreatments(t => [...t, { dose: "", frequency: "", route: "Topical" }]);
    };
    const removeTreatment = (i: number) => setTreatments(t => t.filter((_, idx) => idx !== i));

    const addStudy = () => {
        setStudies(s => [...s, { studyType: "LabTest", name: "" }]);
    };
    const removeStudy = (i: number) => {
        setStudies(s => s.filter((_, idx) => idx !== i));
        setStudyImages(prev => {
            const next = { ...prev };
            delete next[i];
            return next;
        });
    };

    const fieldStyle: React.CSSProperties = { display: "flex", flexDirection: "column", gap: "0.2rem", marginBottom: "0.8rem" };
    const labelStyle: React.CSSProperties = { fontSize: "var(--text-xs)", fontWeight: 600, color: "rgba(44,44,44,0.6)" };
    const inputStyle: React.CSSProperties = { padding: "0.45rem 0.65rem", border: "1px solid rgba(0,0,0,0.15)", borderRadius: 6, fontSize: "var(--text-sm)", width: "100%" };
    const sectionStyle: React.CSSProperties = { marginBottom: "1.2rem", paddingBottom: "1rem", borderBottom: "1px solid rgba(0,0,0,0.06)" };
    const sectionTitle: React.CSSProperties = { fontWeight: 700, fontSize: "var(--text-xs)", textTransform: "uppercase", letterSpacing: "0.06em", color: "var(--color-primary)", margin: "0 0 0.7rem" };
    const row2: React.CSSProperties = { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.8rem" };
    const cardStyle: React.CSSProperties = { background: "rgba(0,0,0,0.03)", borderRadius: 8, padding: "0.8rem", marginBottom: "0.5rem", position: "relative" };

    return (
        <div style={{ background: "white", border: "1px solid rgba(0,0,0,0.1)", borderRadius: 10, padding: "1.5rem", marginBottom: "1.2rem" }}>
            <h3 style={{ margin: "0 0 1.2rem", fontSize: "var(--text-lg)" }}>
                {t("patients.newVisitTitle")}
            </h3>

            {error && <p style={{ color: "var(--color-danger)", marginBottom: "0.8rem", fontSize: "var(--text-sm)" }}>{error}</p>}

            {/* Basic info */}
            <div style={sectionStyle}>
                <p style={sectionTitle}>{t("patients.sectionBasic")}</p>
                <div style={row2}>
                    <div style={fieldStyle}>
                        <label style={labelStyle}>{t("patients.visitTypeLabel")} *</label>
                        <select style={inputStyle} value={visitType} onChange={e => setVisitType(e.target.value as VisitType)}>
                            {VISIT_TYPES.map(vt => <option key={vt} value={vt}>{t(`patients.visitType_${vt}`)}</option>)}
                        </select>
                    </div>
                    <div style={fieldStyle}>
                        <label style={labelStyle}>{t("patients.visitDateLabel")} *</label>
                        <input type="date" style={inputStyle} value={visitDate} onChange={e => setVisitDate(e.target.value)} />
                    </div>
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.chiefComplaint")} *</label>
                    <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 60 }} value={chiefComplaint} onChange={e => setChiefComplaint(e.target.value)} />
                </div>
                <div style={row2}>
                    <div style={fieldStyle}>
                        <label style={labelStyle}>{t("patients.symptomDuration")}</label>
                        <input style={inputStyle} value={symptomDuration} onChange={e => setSymptomDuration(e.target.value)} />
                    </div>
                    <div style={fieldStyle}>
                        <label style={labelStyle}>{t("patients.evolutionNotes")}</label>
                        <input style={inputStyle} value={evolutionNotes} onChange={e => setEvolutionNotes(e.target.value)} />
                    </div>
                </div>
            </div>

            {/* Examination */}
            <div style={sectionStyle}>
                <p style={sectionTitle}>{t("patients.sectionExamination")}</p>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.generalExamination")}</label>
                    <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 60 }} value={generalExam} onChange={e => setGeneralExam(e.target.value)} />
                </div>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.dermoscopicFindings")}</label>
                    <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 60 }} value={dermoscopy} onChange={e => setDermoscopy(e.target.value)} />
                </div>
            </div>

            {/* Lesion Findings */}
            <div style={sectionStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                    <p style={{ ...sectionTitle, margin: 0 }}>{t("patients.sectionLesionFindings")}</p>
                    <button type="button" className="bo-btn-icon bo-btn-icon--primary" onClick={addFinding} style={{ fontSize: "var(--text-xs)" }}>
                        + {t("patients.addFinding")}
                    </button>
                </div>
                {findings.map((f, i) => (
                    <div key={i} style={cardStyle}>
                        <button type="button" className="bo-btn-icon bo-btn-icon--danger" style={{ position: "absolute", top: 6, right: 6 }} onClick={() => removeFinding(i)}>
                            <i className="bi bi-trash"></i>
                        </button>
                        <div style={row2}>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.bodyZoneLabel")}</label>
                                <select style={inputStyle} value={f.bodyZone} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, bodyZone: e.target.value as BodyZone } : x))}>
                                    {BODY_ZONES.map(bz => <option key={bz} value={bz}>{t(`patients.bodyZone_${bz}`)}</option>)}
                                </select>
                            </div>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.distributionLabel")}</label>
                                <select style={inputStyle} value={f.distribution} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, distribution: e.target.value as LesionDistribution } : x))}>
                                    {DISTRIBUTIONS.map(d => <option key={d} value={d}>{t(`patients.distribution_${d}`)}</option>)}
                                </select>
                            </div>
                        </div>
                        <div style={row2}>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.primaryLesionLabel")}</label>
                                <select style={inputStyle} value={f.primaryLesion} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, primaryLesion: e.target.value as PrimaryLesionType } : x))}>
                                    {PRIMARY_LESIONS.map(pl => <option key={pl} value={pl}>{t(`patients.primaryLesion_${pl}`)}</option>)}
                                </select>
                            </div>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.secondaryLesionLabel")}</label>
                                <select style={inputStyle} value={f.secondaryLesion} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, secondaryLesion: e.target.value as SecondaryLesionType } : x))}>
                                    {SECONDARY_LESIONS.map(sl => <option key={sl} value={sl}>{t(`patients.secondaryLesion_${sl}`)}</option>)}
                                </select>
                            </div>
                        </div>
                        <div style={row2}>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.colorLabel")}</label>
                                <input style={inputStyle} value={f.color} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, color: e.target.value } : x))} />
                            </div>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.sizeLabel")}</label>
                                <input style={inputStyle} value={f.size} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, size: e.target.value } : x))} />
                            </div>
                        </div>
                        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap", marginTop: "0.3rem", marginBottom: "0.4rem" }}>
                            <label style={{ fontSize: "var(--text-xs)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
                                <input type="checkbox" checked={f.isPruriginous} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, isPruriginous: e.target.checked } : x))} />
                                {t("patients.pruriginous")}
                            </label>
                            <label style={{ fontSize: "var(--text-xs)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
                                <input type="checkbox" checked={f.isPainful} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, isPainful: e.target.checked } : x))} />
                                {t("patients.painful")}
                            </label>
                        </div>
                        <div style={fieldStyle}>
                            <label style={labelStyle}>{t("patients.findingNotes")}</label>
                            <input style={inputStyle} value={f.notes} onChange={e => setFindings(fs => fs.map((x, idx) => idx === i ? { ...x, notes: e.target.value } : x))} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Diagnoses */}
            <div style={sectionStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                    <p style={{ ...sectionTitle, margin: 0 }}>{t("patients.sectionDiagnoses")}</p>
                    <button type="button" className="bo-btn-icon bo-btn-icon--primary" onClick={addDiagnosis} style={{ fontSize: "var(--text-xs)" }}>
                        + {t("patients.addDiagnosis")}
                    </button>
                </div>
                {diagnoses.map((d, i) => (
                    <div key={i} style={cardStyle}>
                        <button type="button" className="bo-btn-icon bo-btn-icon--danger" style={{ position: "absolute", top: 6, right: 6 }} onClick={() => removeDiagnosis(i)}>
                            <i className="bi bi-trash"></i>
                        </button>
                        <div style={row2}>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.diagnosis")}</label>
                                <select style={inputStyle} value={d.catalogId} onChange={e => setDiagnoses(dx => dx.map((x, idx) => idx === i ? { ...x, catalogId: +e.target.value } : x))}>
                                    {catalog.map(c => <option key={c.id} value={c.id}>{c.name}{c.icdCode ? ` (${c.icdCode})` : ""}</option>)}
                                </select>
                            </div>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.diagnosisTypeLabel")}</label>
                                <select style={inputStyle} value={d.type} onChange={e => setDiagnoses(dx => dx.map((x, idx) => idx === i ? { ...x, type: e.target.value as DiagnosisType } : x))}>
                                    {DIAGNOSIS_TYPES.map(dt => <option key={dt} value={dt}>{t(`patients.diagnosisType_${dt}`)}</option>)}
                                </select>
                            </div>
                        </div>
                        <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginTop: "0.3rem" }}>
                            <label style={{ fontSize: "var(--text-xs)", display: "flex", gap: "0.4rem", alignItems: "center" }}>
                                <input type="checkbox" checked={d.isPrimary} onChange={e => setDiagnoses(dx => dx.map((x, idx) => idx === i ? { ...x, isPrimary: e.target.checked } : x))} />
                                {t("patients.isPrimary")}
                            </label>
                        </div>
                    </div>
                ))}
            </div>

            {/* Treatments */}
            <div style={sectionStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                    <p style={{ ...sectionTitle, margin: 0 }}>{t("patients.sectionTreatments")}</p>
                    <button type="button" className="bo-btn-icon bo-btn-icon--primary" onClick={addTreatment} style={{ fontSize: "var(--text-xs)" }}>
                        + {t("patients.addTreatment")}
                    </button>
                </div>
                {treatments.map((tr, i) => (
                    <div key={i} style={cardStyle}>
                        <button type="button" className="bo-btn-icon bo-btn-icon--danger" style={{ position: "absolute", top: 6, right: 6 }} onClick={() => removeTreatment(i)}>
                            <i className="bi bi-trash"></i>
                        </button>
                        <div style={fieldStyle}>
                            <label style={labelStyle}>{t("patients.medication")}</label>
                            <select style={inputStyle} value={tr.medicationId ?? "free"} onChange={e => setTreatments(ts => ts.map((x, idx) => idx === i ? { ...x, medicationId: e.target.value !== "free" ? +e.target.value : undefined, freeText: e.target.value === "free" ? x.freeText : undefined } : x))}>
                                <option value="free">{t("patients.freeTextMed")}</option>
                                {medications.map(m => <option key={m.id} value={m.id}>{m.genericName}{m.commercialName ? ` (${m.commercialName})` : ""}</option>)}
                            </select>
                        </div>
                        {!tr.medicationId && (
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.freeTextMed")}</label>
                                <input style={inputStyle} value={tr.freeText ?? ""} onChange={e => setTreatments(ts => ts.map((x, idx) => idx === i ? { ...x, freeText: e.target.value } : x))} />
                            </div>
                        )}
                        <div style={row2}>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.dose")} *</label>
                                <input style={inputStyle} value={tr.dose} onChange={e => setTreatments(ts => ts.map((x, idx) => idx === i ? { ...x, dose: e.target.value } : x))} />
                            </div>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.frequency")} *</label>
                                <input style={inputStyle} value={tr.frequency} onChange={e => setTreatments(ts => ts.map((x, idx) => idx === i ? { ...x, frequency: e.target.value } : x))} />
                            </div>
                        </div>
                        <div style={row2}>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.route")}</label>
                                <select style={inputStyle} value={tr.route} onChange={e => setTreatments(ts => ts.map((x, idx) => idx === i ? { ...x, route: e.target.value as TreatmentRoute } : x))}>
                                    {ROUTES.map(r => <option key={r} value={r}>{t(`patients.route_${r}`)}</option>)}
                                </select>
                            </div>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.durationDays")}</label>
                                <input type="number" style={inputStyle} value={tr.durationDays ?? ""} onChange={e => setTreatments(ts => ts.map((x, idx) => idx === i ? { ...x, durationDays: e.target.value ? +e.target.value : undefined } : x))} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Studies */}
            <div style={sectionStyle}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
                    <p style={{ ...sectionTitle, margin: 0 }}>{t("patients.sectionStudies")}</p>
                    <button type="button" className="bo-btn-icon bo-btn-icon--primary" onClick={addStudy} style={{ fontSize: "var(--text-xs)" }}>
                        + {t("patients.addStudy")}
                    </button>
                </div>
                {studies.map((s, i) => (
                    <div key={i} style={cardStyle}>
                        <button type="button" className="bo-btn-icon bo-btn-icon--danger" style={{ position: "absolute", top: 6, right: 6 }} onClick={() => removeStudy(i)}>
                            <i className="bi bi-trash"></i>
                        </button>
                        <div style={row2}>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.studyTypeLabel")}</label>
                                <select style={inputStyle} value={s.studyType} onChange={e => setStudies(ss => ss.map((x, idx) => idx === i ? { ...x, studyType: e.target.value as StudyType } : x))}>
                                    {STUDY_TYPES.map(st => <option key={st} value={st}>{t(`patients.studyType_${st}`)}</option>)}
                                </select>
                            </div>
                            <div style={fieldStyle}>
                                <label style={labelStyle}>{t("patients.studyName")} *</label>
                                <input style={inputStyle} value={s.name} onChange={e => setStudies(ss => ss.map((x, idx) => idx === i ? { ...x, name: e.target.value } : x))} />
                            </div>
                        </div>
                        {/* Image upload - available for ALL study types */}
                        <div style={fieldStyle}>
                            <label style={labelStyle}>{t("patients.studyImageLabel")}</label>
                            <input
                                type="file"
                                accept="image/*"
                                style={{ fontSize: "var(--text-xs)", padding: "0.3rem 0" }}
                                onChange={e => handleImageChange(i, e)}
                            />
                            {studyImages[i]?.uploading && (
                                <span style={{ fontSize: "var(--text-xs)", color: "var(--color-secondary)" }}>{t("patients.uploading")}</span>
                            )}
                            {studyImages[i]?.preview && !studyImages[i]?.uploading && (
                                <ExpandableImage src={studyImages[i].preview!} alt={s.name} />
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Plan */}
            <div style={sectionStyle}>
                <p style={sectionTitle}>{t("patients.sectionPlan")}</p>
                <div style={fieldStyle}>
                    <label style={labelStyle}>{t("patients.assessmentAndPlan")}</label>
                    <textarea style={{ ...inputStyle, resize: "vertical", minHeight: 80 }} value={plan} onChange={e => setPlan(e.target.value)} />
                </div>
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "0.8rem", justifyContent: "flex-end" }}>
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