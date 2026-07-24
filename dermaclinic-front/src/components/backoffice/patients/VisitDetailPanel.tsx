import { useState } from "react";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import type { Visit } from "../../../types/clinical";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";

interface VisitDetailPanelProps {
    visit: Visit;
    onClose: () => void;
}

// ---------------------------------------------------------------------------
// Expandable image with zoom/pan (visit detail variant)
// ---------------------------------------------------------------------------
function ExpandableZoomImage({ src, alt }: { src: string; alt: string }) {
    const [expanded, setExpanded] = useState(false);

    const fullSrc = src.startsWith("http") ? src : `${window.location.origin}${src}`;

    return (
        <>
            <div className="vd-img-thumb" onClick={() => setExpanded(true)}>
                <img src={fullSrc} alt={alt} />
            </div>
            {expanded && (
                <div className="vd-img-fullscreen">
                    <TransformWrapper
                        initialScale={0.6}
                        minScale={0.6}
                        maxScale={10}
                        centerOnInit
                        centerZoomedOut
                        limitToBounds={false}
                        wheel={{ step: 0.15 }}
                        doubleClick={{ mode: "zoomIn" }}
                    >
                        <TransformComponent wrapperStyle={{ width: "100vw", height: "100vh" }}>
                            <img
                                src={fullSrc}
                                alt={alt}
                                draggable={false}
                                style={{ display: "block", width: "auto", height: "auto", maxWidth: "none", maxHeight: "none", userSelect: "none" }}
                            />
                        </TransformComponent>
                    </TransformWrapper>
                    <button
                        className="vd-img-close-btn"
                        onClick={() => setExpanded(false)}
                        aria-label="Close"
                    >
                        <i className="bi bi-x-circle-fill" />
                    </button>
                </div>
            )}
        </>
    );
}

// ---------------------------------------------------------------------------
// Section wrapper
// ---------------------------------------------------------------------------
function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div className="vd-section">
            <p className="vd-section-title">{title}</p>
            {children}
        </div>
    );
}

// ---------------------------------------------------------------------------
// Label-value field
// ---------------------------------------------------------------------------
function Field({ label, value }: { label: string; value: string }) {
    return (
        <div className="vd-field">
            <span className="vd-field-label">{label}: </span>
            <span className="vd-field-value">{value}</span>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export default function VisitDetailPanel({ visit, onClose }: VisitDetailPanelProps) {
    const { t } = useTranslation();
    const fmtDate = (d: string | null) => d ? format(new Date(d), "dd/MM/yyyy") : " - ";

    return (
        <div className="vd-container">
            {/* Header */}
            <div className="vd-header">
                <div>
                    <h3 className="vd-title">
                        {t(`patients.visitType_${visit.visitType}`)}  -  {fmtDate(visit.visitDate)}
                    </h3>
                    <p className="vd-meta">
                        {t("patients.attendingDoctor")}: {visit.attendingDoctorName}
                        &nbsp;&middot;&nbsp;{t("patients.registeredAt")}: {format(new Date(visit.createdAt), "dd/MM/yyyy HH:mm")}
                    </p>
                </div>
                <button className="bo-btn-icon" onClick={onClose} title={t("patients.closeDetail")}>
                    <i className="bi bi-x-lg"></i>
                </button>
            </div>

            {/* Anamnesis */}
            <Section title={t("patients.sectionAnamnesis")}>
                <Field label={t("patients.chiefComplaint")} value={visit.chiefComplaint} />
                {visit.symptomDuration && <Field label={t("patients.symptomDuration")} value={visit.symptomDuration} />}
                {visit.evolutionNotes && <Field label={t("patients.evolutionNotes")} value={visit.evolutionNotes} />}
            </Section>

            {/* Examination */}
            {(visit.generalExamination || visit.dermoscopicFindings || visit.findings.length > 0) && (
                <Section title={t("patients.sectionExamination")}>
                    {visit.generalExamination && <Field label={t("patients.generalExamination")} value={visit.generalExamination} />}
                    {visit.dermoscopicFindings && <Field label={t("patients.dermoscopicFindings")} value={visit.dermoscopicFindings} />}
                    {visit.findings.length > 0 && (
                        <div className="vd-findings-list">
                            <p className="vd-findings-heading">{t("patients.findings")}</p>
                            {visit.findings.map((f) => (
                                <div key={f.id} className="vd-finding">
                                    <strong>{t(`patients.bodyZone_${f.bodyZone}`)}</strong>
                                    {"  -  "}{t(`patients.primaryLesion_${f.primaryLesion}`)}
                                    {f.secondaryLesion !== "None" && ` + ${t(`patients.secondaryLesion_${f.secondaryLesion}`)}`}
                                    {f.color && `  \u00B7  ${f.color}`}
                                    {f.size && `  \u00B7  ${f.size}`}
                                    {f.isPruriginous && <span className="vd-finding-warning"> - {t("patients.pruriginous")}</span>}
                                    {f.isPainful && <span className="vd-finding-warning"> - {t("patients.painful")}</span>}
                                    {f.notes && <p className="vd-finding-notes">{f.notes}</p>}
                                </div>
                            ))}
                        </div>
                    )}
                </Section>
            )}

            {/* Diagnoses */}
            {visit.diagnoses.length > 0 && (
                <Section title={t("patients.sectionDiagnoses")}>
                    {visit.diagnoses.map((d) => (
                        <div key={d.id} className="vd-diagnosis">
                            {d.isPrimary && <span className="bo-badge bo-badge--primary-dx">{t("patients.primaryDx")}</span>}
                            <span className={`bo-badge ${d.diagnosisType === "Confirmed" ? "bo-badge--confirmed" : "bo-badge--pending"}`}>
                                {t(`patients.diagnosisType_${d.diagnosisType}`)}
                            </span>
                            <strong className="vd-diagnosis-name">{d.diagnosisName}</strong>
                            {d.icdCode && <span className="vd-diagnosis-icd">{d.icdCode}</span>}
                            {d.notes && <span className="vd-diagnosis-note">&middot;  {d.notes}</span>}
                        </div>
                    ))}
                </Section>
            )}

            {/* Treatments */}
            {visit.treatments.length > 0 && (
                <Section title={t("patients.sectionTreatments")}>
                    {visit.treatments.map((tr) => (
                        <div key={tr.id} className="vd-treatment">
                            <p className="vd-treatment-name">
                                {tr.medicationName ?? tr.freeTextMedication}
                                &nbsp;<span className="bo-badge bo-badge--neutral">{t(`patients.route_${tr.route}`)}</span>
                            </p>
                            <p className="vd-treatment-dose">
                                {tr.dose}  &middot;  {tr.frequency}
                                {tr.durationDays && `  \u00B7  ${tr.durationDays} ${t("patients.days")}`}
                            </p>
                            {tr.instructions && <p className="vd-treatment-instructions">{tr.instructions}</p>}
                        </div>
                    ))}
                </Section>
            )}

            {/* Studies */}
            {visit.studies.length > 0 && (
                <Section title={t("patients.sectionStudies")}>
                    {visit.studies.map((s) => (
                        <div key={s.id} className="vd-study">
                            <span className="bo-badge bo-badge--neutral vd-study-badge">
                                {t(`patients.studyType_${s.studyType}`)}
                            </span>
                            <strong>{s.name}</strong>
                            {s.isAbnormal && <span className="bo-badge bo-badge--danger vd-study-abnormal">{t("patients.abnormal")}</span>}
                            {s.result && <p className="vd-study-result">{s.result}</p>}
                            {s.attachmentUrl && (
                                <div>
                                    <p className="vd-study-image-label">{t("patients.studyImageLabel")}</p>
                                    <ExpandableZoomImage src={s.attachmentUrl} alt={s.name} />
                                </div>
                            )}
                        </div>
                    ))}
                </Section>
            )}

            {/* Plan */}
            {visit.assessmentAndPlan && (
                <Section title={t("patients.sectionPlan")}>
                    <p className="vd-plan-text">{visit.assessmentAndPlan}</p>
                </Section>
            )}
        </div>
    );
}