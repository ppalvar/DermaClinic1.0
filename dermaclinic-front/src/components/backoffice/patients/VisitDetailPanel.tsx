import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import type { Visit } from "../../../types/clinical";

interface VisitDetailPanelProps {
    visit: Visit;
    onClose: () => void;
}

export default function VisitDetailPanel({ visit, onClose }: VisitDetailPanelProps) {
    const { t } = useTranslation();
    const fmtDate = (d: string | null) => d ? format(new Date(d), "dd/MM/yyyy") : " - ";

    return (
        <div style={{
            background: "var(--color-surface, #f8f8f8)",
            border: "1px solid rgba(0,0,0,0.08)",
            borderRadius: 10,
            padding: "1.5rem",
            marginTop: "1rem"
        }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.2rem" }}>
                <div>
                    <h3 style={{ margin: 0, fontSize: "var(--text-lg)" }}>
                        {t(`patients.visitType_${visit.visitType}`)}  -  {fmtDate(visit.visitDate)}
                    </h3>
                    <p style={{ margin: "0.2rem 0 0", fontSize: "var(--text-xs)", color: "rgba(44,44,44,0.5)" }}>
                        {t("patients.attendingDoctor")}: {visit.attendingDoctorName}
                        &nbsp; · &nbsp;{t("patients.registeredAt")}: {format(new Date(visit.createdAt), "dd/MM/yyyy HH:mm")}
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
                        <div style={{ marginTop: "0.5rem" }}>
                            <p style={{ fontWeight: 600, margin: "0 0 0.4rem" }}>{t("patients.findings")}</p>
                            {visit.findings.map(f => (
                                <div key={f.id} style={{
                                    background: "white", border: "1px solid rgba(0,0,0,0.06)",
                                    borderRadius: 6, padding: "0.6rem 0.8rem", marginBottom: "0.4rem",
                                    fontSize: "var(--text-sm)"
                                }}>
                                    <strong>{t(`patients.bodyZone_${f.bodyZone}`)}</strong>
                                    {"  -  "}{t(`patients.primaryLesion_${f.primaryLesion}`)}
                                    {f.secondaryLesion !== "None" && ` + ${t(`patients.secondaryLesion_${f.secondaryLesion}`)}`}
                                    {f.color && `  ·  ${f.color}`}
                                    {f.size && `  ·  ${f.size}`}
                                    {f.isPruriginous && <span style={{ color: "var(--color-warning, #c47a00)", marginLeft: 6 }}>âœ¦ {t("patients.pruriginous")}</span>}
                                    {f.notes && <p style={{ margin: "0.3rem 0 0", opacity: 0.7 }}>{f.notes}</p>}
                                </div>
                            ))}
                        </div>
                    )}
                </Section>
            )}

            {/* Diagnoses */}
            {visit.diagnoses.length > 0 && (
                <Section title={t("patients.sectionDiagnoses")}>
                    {visit.diagnoses.map(d => (
                        <div key={d.id} style={{
                            display: "flex", gap: "0.5rem", alignItems: "center",
                            padding: "0.4rem 0", borderBottom: "1px solid rgba(0,0,0,0.05)"
                        }}>
                            {d.isPrimary && <span className="bo-badge bo-badge--primary-dx">{t("patients.primaryDx")}</span>}
                            <span className={`bo-badge ${d.diagnosisType === "Confirmed" ? "bo-badge--confirmed" : "bo-badge--pending"}`}>
                                {t(`patients.diagnosisType_${d.diagnosisType}`)}
                            </span>
                            <strong style={{ fontSize: "var(--text-sm)" }}>{d.diagnosisName}</strong>
                            {d.icdCode && <span style={{ fontSize: "var(--text-xs)", opacity: 0.5 }}>{d.icdCode}</span>}
                            {d.notes && <span style={{ fontSize: "var(--text-xs)", opacity: 0.7 }}> ·  {d.notes}</span>}
                        </div>
                    ))}
                </Section>
            )}

            {/* Treatments */}
            {visit.treatments.length > 0 && (
                <Section title={t("patients.sectionTreatments")}>
                    {visit.treatments.map(tr => (
                        <div key={tr.id} style={{
                            background: "white", border: "1px solid rgba(0,0,0,0.06)",
                            borderRadius: 6, padding: "0.6rem 0.8rem", marginBottom: "0.4rem"
                        }}>
                            <p style={{ margin: 0, fontWeight: 600, fontSize: "var(--text-sm)" }}>
                                {tr.medicationName ?? tr.freeTextMedication}
                                &nbsp;<span className="bo-badge bo-badge--neutral">{t(`patients.route_${tr.route}`)}</span>
                            </p>
                            <p style={{ margin: "0.2rem 0 0", fontSize: "var(--text-xs)", opacity: 0.7 }}>
                                {tr.dose}  ·  {tr.frequency}
                                {tr.durationDays && `  ·  ${tr.durationDays} ${t("patients.days")}`}
                            </p>
                            {tr.instructions && <p style={{ margin: "0.3rem 0 0", fontSize: "var(--text-xs)", opacity: 0.6 }}>{tr.instructions}</p>}
                        </div>
                    ))}
                </Section>
            )}

            {/* Studies */}
            {visit.studies.length > 0 && (
                <Section title={t("patients.sectionStudies")}>
                    {visit.studies.map(s => (
                        <div key={s.id} style={{
                            padding: "0.5rem 0", borderBottom: "1px solid rgba(0,0,0,0.05)",
                            fontSize: "var(--text-sm)"
                        }}>
                            <span className="bo-badge bo-badge--neutral" style={{ marginRight: "0.4rem" }}>
                                {t(`patients.studyType_${s.studyType}`)}
                            </span>
                            <strong>{s.name}</strong>
                            {s.isAbnormal && <span className="bo-badge bo-badge--danger" style={{ marginLeft: "0.4rem" }}>{t("patients.abnormal")}</span>}
                            {s.result && <p style={{ margin: "0.3rem 0 0", opacity: 0.7 }}>{s.result}</p>}
                        </div>
                    ))}
                </Section>
            )}

            {/* Plan */}
            {visit.assessmentAndPlan && (
                <Section title={t("patients.sectionPlan")}>
                    <p style={{ margin: 0, whiteSpace: "pre-wrap", fontSize: "var(--text-sm)" }}>
                        {visit.assessmentAndPlan}
                    </p>
                </Section>
            )}
        </div>
    );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <div style={{ marginBottom: "1rem" }}>
            <p style={{
                fontWeight: 700, margin: "0 0 0.4rem",
                fontSize: "var(--text-xs)", textTransform: "uppercase",
                letterSpacing: "0.05em", color: "var(--color-primary)"
            }}>
                {title}
            </p>
            {children}
        </div>
    );
}

function Field({ label, value }: { label: string; value: string }) {
    return (
        <div style={{ marginBottom: "0.4rem" }}>
            <span style={{ fontWeight: 600, fontSize: "var(--text-xs)", opacity: 0.6 }}>{label}: </span>
            <span style={{ fontSize: "var(--text-sm)" }}>{value}</span>
        </div>
    );
}