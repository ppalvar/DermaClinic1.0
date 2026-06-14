import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { getPatient, getVisits, createVisit, createMedicalRecord, updatePatient } from "../../services/clinicalHistoryService";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import VisitDetailPanel from "../../components/backoffice/patients/VisitDetailPanel";
import NewVisitForm from "../../components/backoffice/patients/NewVisitForm";
import StartClinicHistoryForm from "../../components/backoffice/patients/StartClinicHistoryForm";
import EditPatientForm from "../../components/backoffice/patients/EditPatientForm";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import type { PatientDetail, Visit, CreateVisitPayload, CreateMedicalRecordPayload, UpdatePatientPayload } from "../../types/clinical";

export default function PatientHistory() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t } = useTranslation();

    const [patient, setPatient] = useState<PatientDetail | null>(null);
    const [visits, setVisits] = useState<Visit[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);
    const [showNewForm, setShowNewForm] = useState(false);
    const [showStartHistory, setShowStartHistory] = useState(false);
    const [showEditPatient, setShowEditPatient] = useState(false);
    const [confirmNew, setConfirmNew] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    usePageTitle(patient?.fullName ?? t("patients.pageTitle"), t("patients.historySubtitle"));

    const loadData = async () => {
        if (!id) return;
        setLoading(true);
        try {
            const p = await getPatient(+id);
            setPatient(p);
            if (p.medicalRecord) {
                const v = await getVisits(p.medicalRecord.id);
                setVisits(v);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { loadData(); }, [id]);

    const handleAddVisitClick = () => setConfirmNew(true);
    const handleConfirmNewVisit = () => { setConfirmNew(false); setShowNewForm(true); setSelectedVisit(null); };

    const handleSubmitVisit = async (payload: CreateVisitPayload) => {
        if (!patient?.medicalRecord) return;
        setSaving(true); setSaveError(null);
        try {
            await createVisit(patient.medicalRecord.id, payload);
            setShowNewForm(false);
            await loadData();
        } catch (e) {
            setSaveError(`${t("patients.errorSave")} ${(e as Error).message}`);
        } finally { setSaving(false); }
    };

    const handleStartHistory = async (payload: CreateMedicalRecordPayload) => {
        if (!patient) return;
        setSaving(true); setSaveError(null);
        try {
            await createMedicalRecord(patient.id, payload);
            setShowStartHistory(false);
            await loadData();
        } catch (e) {
            setSaveError(`${t("patients.errorSave")} ${(e as Error).message}`);
        } finally { setSaving(false); }
    };

    const handleEditPatient = async (payload: UpdatePatientPayload) => {
        if (!patient) return;
        setSaving(true); setSaveError(null);
        try {
            await updatePatient(patient.id, payload);
            setShowEditPatient(false);
            await loadData();
        } catch (e) {
            setSaveError(`${t("patients.errorSave")} ${(e as Error).message}`);
        } finally { setSaving(false); }
    };

    if (loading) return <LoadingSpinner message={t("patients.loading")} />;
    if (!patient) return (
        <div className="bo-card">
            <p>{t("patients.notFound")}</p>
            <button className="btn btn--outline" onClick={() => navigate("/backoffice/patients")}>
                {t("patients.backToList")}
            </button>
        </div>
    );

    const mr = patient.medicalRecord;

    return (
        <div>
            {/* Back + header */}
            <div style={{ marginBottom: "1.2rem" }}>
                <button
                    className="btn btn--outline"
                    style={{ fontSize: "var(--text-xs)", padding: "0.3rem 0.8rem", marginBottom: "0.8rem" }}
                    onClick={() => navigate("/backoffice/patients")}
                >
                    <i className="bi bi-arrow-left"></i> {t("patients.backToList")}
                </button>

                <div className="bo-card" style={{ marginBottom: "1rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.8rem", padding: "1em" }}>
                        <div>
                            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "0.25rem" }}>
                                <h2 style={{ margin: 0, fontSize: "var(--text-xl)" }}>{patient.fullName}</h2>
                                <span
                                    title={t("patients.patientCodeTooltip")}
                                    style={{
                                        fontFamily: "monospace", fontSize: "var(--text-xs)",
                                        fontWeight: 700, color: "var(--color-secondary)",
                                        background: "rgba(46,110,142,0.08)",
                                        border: "1px solid rgba(46,110,142,0.25)",
                                        borderRadius: 6, padding: "0.15rem 0.5rem",
                                        letterSpacing: "0.06em", userSelect: "all"
                                    }}
                                >
                                    {patient.patientCode}
                                </span>
                            </div>
                            <p style={{ margin: 0, fontSize: "var(--text-sm)", opacity: 0.6 }}>
                                {t(`patients.sex_${patient.biologicalSex}`)}  &middot;  {patient.ageYears} {t("patients.years")}  &middot;{" "}
                                {t(`patients.documentType_${patient.documentType}`)} {patient.documentNumber}
                                {patient.occupation && ` \u00B7 ${patient.occupation}`}
                            </p>
                            {patient.skinPhototype && (
                                <p style={{ margin: "0.2rem 0 0", fontSize: "var(--text-xs)", opacity: 0.55 }}>
                                    Fitzpatrick {patient.skinPhototype.replace("Type", "")}
                                    {patient.referredBy && ` \u00B7 ${t("patients.referredBy")}: ${patient.referredBy}`}
                                </p>
                            )}
                            {patient.address && (
                                <p style={{ margin: "0.2rem 0 0", fontSize: "var(--text-xs)", opacity: 0.5 }}>
                                    <i className="bi bi-geo-alt" style={{ marginRight: 4 }}></i>{patient.address}
                                </p>
                            )}
                        </div>
                        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", alignItems: "center" }}>
                            {patient.phone && <a href={`tel:${patient.phone}`} className="bo-badge bo-badge--neutral"><i className="bi bi-phone"></i> {patient.phone}</a>}
                            {patient.email && <a href={`mailto:${patient.email}`} className="bo-badge bo-badge--neutral"><i className="bi bi-envelope"></i> {patient.email}</a>}
                            <button
                                className="btn btn--outline"
                                style={{ fontSize: "var(--text-xs)", padding: "0.3rem 0.9rem" }}
                                onClick={() => setShowEditPatient(true)}
                            >
                                <i className="bi bi-pencil"></i> {t("patients.editPatient")}
                            </button>
                        </div>
                    </div>

                    {/* Medical record summary */}
                    {mr && (
                        <div style={{ marginTop: "1rem", padding: "0.8rem 1rem", background: "rgba(0,0,0,0.025)", borderRadius: 8 }}>
                            {/* Info cards grid */}
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "0.6rem", marginBottom: "0.75rem" }}>
                                {mr.knownAllergies && (
                                    <InfoCard icon="bi-exclamation-triangle" label={t("patients.knownAllergies")} value={mr.knownAllergies} danger />
                                )}
                                {mr.personalPathologicalHistory && (
                                    <InfoCard icon="bi-clipboard-pulse" label={t("patients.personalHistory")} value={mr.personalPathologicalHistory} />
                                )}
                                {mr.familyDermatologicalHistory && (
                                    <InfoCard icon="bi-people" label={t("patients.familyHistory")} value={mr.familyDermatologicalHistory} />
                                )}
                                {mr.currentMedications && (
                                    <InfoCard icon="bi-capsule" label={t("patients.currentMedications")} value={mr.currentMedications} />
                                )}
                                {mr.additionalNotes && (
                                    <InfoCard icon="bi-sticky" label={t("patients.additionalNotes")} value={mr.additionalNotes} />
                                )}
                                <InfoCard icon="bi-calendar-check" label={t("patients.totalVisits")} value={String(mr.totalVisits)} />
                                {mr.lastVisitDate && (
                                    <InfoCard icon="bi-clock-history" label={t("patients.lastVisit")} value={format(new Date(mr.lastVisitDate), "dd/MM/yyyy")} />
                                )}
                                {mr.consentDate && (
                                    <InfoCard icon="bi-file-earmark-check" label={t("patients.consentDate")} value={format(new Date(mr.consentDate), "dd/MM/yyyy")} />
                                )}
                            </div>
                            {/* Badges row */}
                            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", paddingTop: "0.4rem", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                                {mr.isAtopic && <span className="bo-badge bo-badge--warning">{t("patients.atopic")}</span>}
                                {mr.hasPhotodermatosis && <span className="bo-badge bo-badge--warning">{t("patients.photodermatosis")}</span>}
                                {mr.smoker && <span className="bo-badge bo-badge--warning">{t("patients.smoker")}</span>}
                                {mr.consentSigned && <span className="bo-badge bo-badge--confirmed">{t("patients.consentSigned")}</span>}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Edit patient modal */}
            {showEditPatient && (
                <div className="ph-modal-overlay">
                    <div className="ph-modal-box">
                        <EditPatientForm
                            patient={patient}
                            onSubmit={handleEditPatient}
                            onCancel={() => setShowEditPatient(false)}
                            saving={saving}
                            error={saveError}
                        />
                    </div>
                </div>
            )}

            {/* Confirm new visit dialog */}
            {confirmNew && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 600, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <div style={{ background: "white", borderRadius: 12, padding: "2rem", maxWidth: 420, width: "90%", textAlign: "center" }}>
                        <h3 style={{ margin: "0 0 0.8rem" }}>{t("patients.confirmNewVisitTitle")}</h3>
                        <p style={{ margin: "0 0 1.4rem", opacity: 0.7 }}>{t("patients.confirmNewVisitMsg")}</p>
                        <div style={{ display: "flex", gap: "0.8rem", justifyContent: "center" }}>
                            <button className="btn btn--outline" onClick={() => setConfirmNew(false)}>{t("patients.cancel")}</button>
                            <button className="btn btn--primary" onClick={handleConfirmNewVisit}>{t("patients.confirmYes")}</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Visits section */}
            <div className="bo-card" style={{ padding: "0.5em" }}>
                <div className="bo-card__header" style={{ marginBottom: "1em" }}>
                    <h2 className="bo-card__title">{t("patients.visitsTitle")}</h2>
                    <div style={{ display: "flex", gap: "0.5rem" }}>
                        {!mr && (
                            <button
                                className="btn btn--primary"
                                style={{ fontSize: "var(--text-xs)", padding: "0.45rem 1.1rem" }}
                                onClick={() => setShowStartHistory(true)}
                            >
                                <i className="bi bi-journal-plus"></i> {t("patients.startHistory")}
                            </button>
                        )}
                        {mr && !showNewForm && (
                            <button
                                className="btn btn--primary"
                                style={{ fontSize: "var(--text-xs)", padding: "0.45rem 1.1rem" }}
                                onClick={handleAddVisitClick}
                            >
                                + {t("patients.addVisit")}
                            </button>
                        )}
                    </div>
                </div>

                {showStartHistory && !mr && (
                    <StartClinicHistoryForm
                        patientId={patient.id}
                        onSubmit={handleStartHistory}
                        onCancel={() => setShowStartHistory(false)}
                        saving={saving}
                        error={saveError}
                    />
                )}

                {showNewForm && mr && (
                    <NewVisitForm
                        medicalRecordId={mr.id}
                        onSubmit={handleSubmitVisit}
                        onCancel={() => setShowNewForm(false)}
                        saving={saving}
                        error={saveError}
                    />
                )}

                {!mr && !showStartHistory && (
                    <div className="bo-empty">
                        <span className="bo-empty__icon"><i className="bi bi-journal-x"></i></span>
                        {t("patients.noMedicalRecord")}
                    </div>
                )}

                {mr && visits.length === 0 && !showNewForm && (
                    <div className="bo-empty">
                        <span className="bo-empty__icon"><i className="bi bi-journal-medical"></i></span>
                        {t("patients.noVisits")}
                    </div>
                )}

                {visits.map(v => (
                    <div key={v.id} style={{ border: "1px solid rgba(0,0,0,0.07)", borderRadius: 8, marginBottom: "0.7rem", overflow: "hidden" }}>
                        <button
                            style={{ width: "100%", background: "none", border: "none", padding: "0.9rem 1rem", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", textAlign: "left" }}
                            onClick={() => setSelectedVisit(selectedVisit?.id === v.id ? null : v)}
                        >
                            <div>
                                <strong style={{ fontSize: "var(--text-sm)" }}>
                                    {t(`patients.visitType_${v.visitType}`)}  -  {format(new Date(v.visitDate), "dd/MM/yyyy")}
                                </strong>
                                <span style={{ marginLeft: "0.8rem", fontSize: "var(--text-xs)", opacity: 0.6 }}>
                                    {v.chiefComplaint}
                                </span>
                            </div>
                            <div style={{ display: "flex", gap: "0.4rem", alignItems: "center", flexShrink: 0 }}>
                                {v.diagnoses.filter(d => d.isPrimary).map(d => (
                                    <span key={d.id} className="bo-badge bo-badge--confirmed" style={{ fontSize: "var(--text-xs)" }}>
                                        {d.diagnosisName}
                                    </span>
                                ))}
                                <i className={`bi bi-chevron-${selectedVisit?.id === v.id ? "up" : "down"}`} style={{ opacity: 0.4 }}></i>
                            </div>
                        </button>

                        {selectedVisit?.id === v.id && (
                            <div style={{ padding: "0 1rem 1rem" }}>
                                <VisitDetailPanel visit={v} onClose={() => setSelectedVisit(null)} />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}

function InfoCard({ icon, label, value, danger = false }: { icon: string; label: string; value: string; danger?: boolean }) {
    return (
        <div className={`ph-info-card${danger ? " ph-info-card--danger" : ""}`}>
            <p className="ph-info-card__label">
                <i className={`bi ${icon}`} style={{ marginRight: 4 }}></i>{label}
            </p>
            <p className="ph-info-card__value">{value}</p>
        </div>
    );
}