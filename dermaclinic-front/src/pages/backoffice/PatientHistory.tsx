import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { exportClinicalHistoryPdf } from "../../services/clinicalHistoryService";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import {
    getPatient, getVisits, createVisit,
    createMedicalRecord, updatePatient,
} from "../../services/clinicalHistoryService";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import VisitDetailPanel from "../../components/backoffice/patients/VisitDetailPanel";
import NewVisitForm from "../../components/backoffice/patients/NewVisitForm";
import StartClinicHistoryForm from "../../components/backoffice/patients/StartClinicHistoryForm";
import EditPatientForm from "../../components/backoffice/patients/EditPatientForm";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import type {
    PatientDetail, Visit, CreateVisitPayload,
    CreateMedicalRecordPayload, UpdatePatientPayload,
    MedicalRecordSummary,
} from "../../types/clinical";

// ---------------------------------------------------------------------------
// InfoCard sub-component
// ---------------------------------------------------------------------------
function InfoCard({ icon, label, value, danger = false }: {
    icon: string; label: string; value: string; danger?: boolean;
}) {
    return (
        <div className={`ph-info-card${danger ? " ph-info-card--danger" : ""}`}>
            <p className="ph-info-card__label">
                <i className={`bi ${icon}`} style={{ marginRight: 4 }}></i>{label}
            </p>
            <p className="ph-info-card__value">{value}</p>
        </div>
    );
}

// ---------------------------------------------------------------------------
// PatientHeader sub-component
// ---------------------------------------------------------------------------
function PatientHeader({
    patient,
    onEdit,
}: {
    patient: PatientDetail;
    onEdit: () => void;
}) {
    const { t } = useTranslation();
    return (
        <div className="ph-header-inner">
            <div>
                <div className="ph-header-name-row">
                    <h2 className="ph-header-name">{patient.fullName}</h2>
                    <span className="ph-patient-code" title={t("patients.patientCodeTooltip")}>
                        {patient.patientCode}
                    </span>
                </div>
                <p className="ph-header-meta">
                    {t(`patients.sex_${patient.biologicalSex}`)}  &middot;  {patient.ageYears} {t("patients.years")}  &middot;{" "}
                    {t(`patients.documentType_${patient.documentType}`)} {patient.documentNumber}
                    {patient.occupation && ` \u00B7 ${patient.occupation}`}
                </p>
                {patient.skinPhototype && (
                    <p className="ph-header-phototype">
                        Fitzpatrick {patient.skinPhototype.replace("Type", "")}
                        {patient.referredBy && ` \u00B7 ${t("patients.referredBy")}: ${patient.referredBy}`}
                    </p>
                )}
                {patient.address && (
                    <p className="ph-header-address">
                        <i className="bi bi-geo-alt" style={{ marginRight: 4 }}></i>{patient.address}
                    </p>
                )}
            </div>
            <div className="ph-header-actions">
                {patient.phone && (
                    <a href={`tel:${patient.phone}`} className="bo-badge bo-badge--neutral">
                        <i className="bi bi-phone"></i> {patient.phone}
                    </a>
                )}
                {patient.email && (
                    <a href={`mailto:${patient.email}`} className="bo-badge bo-badge--neutral">
                        <i className="bi bi-envelope"></i> {patient.email}
                    </a>
                )}
                <button className="btn btn--outline ph-header-edit-btn" onClick={onEdit}>
                    <i className="bi bi-pencil"></i> {t("patients.editPatient")}
                </button>
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// MedicalRecordSummaryPanel sub-component
// ---------------------------------------------------------------------------
function MedicalRecordSummaryPanel({ mr, nextConsultation }: { mr: MedicalRecordSummary; nextConsultation?: string | null }) {
    const { t } = useTranslation();
    return (
        <div className="ph-mr-summary">
            <div className="ph-mr-grid">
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
                {nextConsultation && (
                    <InfoCard icon="bi-calendar-plus" label={t("patients.nextConsultation")} value={format(new Date(nextConsultation), "dd/MM/yyyy")} />
                )}
            </div>
            <div className="ph-mr-badges">
                {mr.isAtopic && <span className="bo-badge bo-badge--warning">{t("patients.atopic")}</span>}
                {mr.hasPhotodermatosis && <span className="bo-badge bo-badge--warning">{t("patients.photodermatosis")}</span>}
                {mr.smoker && <span className="bo-badge bo-badge--warning">{t("patients.smoker")}</span>}
                {mr.consentSigned && <span className="bo-badge bo-badge--confirmed">{t("patients.consentSigned")}</span>}
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// ConfirmVisitDialog sub-component
// ---------------------------------------------------------------------------
function ConfirmVisitDialog({
    onConfirm,
    onCancel,
}: {
    onConfirm: () => void;
    onCancel: () => void;
}) {
    const { t } = useTranslation();
    return (
        <div className="ph-confirm-overlay">
            <div className="ph-confirm-box">
                <h3 className="ph-confirm-title">{t("patients.confirmNewVisitTitle")}</h3>
                <p className="ph-confirm-msg">{t("patients.confirmNewVisitMsg")}</p>
                <div className="ph-confirm-actions">
                    <button className="btn btn--outline" onClick={onCancel}>{t("patients.cancel")}</button>
                    <button className="btn btn--primary" onClick={onConfirm}>{t("patients.confirmYes")}</button>
                </div>
            </div>
        </div>
    );
}

// ---------------------------------------------------------------------------
// Main page
// ---------------------------------------------------------------------------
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
    const [pdfLoading, setPdfLoading] = useState<boolean>(false);

    usePageTitle(patient?.fullName ?? t("patients.pageTitle"), t("patients.historySubtitle"));

    const loadData = useCallback(async () => {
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
    }, [id]);

    useEffect(() => { loadData(); }, [loadData]);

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


    const handleDownloadPdf = async (): Promise<void> => {
        if (!patient) return;
        setPdfLoading(true);
        try {
            const blob = await exportClinicalHistoryPdf(patient.patientCode, 'es');
            const url  = URL.createObjectURL(blob);
            const a    = document.createElement('a');
            a.href     = url;
            a.download = `historia-clinica-${patient.patientCode}.pdf`;
            a.click();
            URL.revokeObjectURL(url);
        } catch {
            // silent - the PDF download failed
        } finally {
            setPdfLoading(false);
        }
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
            {/* Back button */}
            <button
                className="btn btn--outline ph-back-btn"
                onClick={() => navigate("/backoffice/patients")}
            >
                <i className="bi bi-arrow-left"></i> {t("patients.backToList")}
            </button>

            {/* Patient card */}
            <div className="bo-card ph-header-card">
                <PatientHeader patient={patient} onEdit={() => setShowEditPatient(true)} />
                {mr && <MedicalRecordSummaryPanel mr={mr} nextConsultation={visits.length > 0 ? visits[0].nextConsultationDate : null} />}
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
                <ConfirmVisitDialog
                    onConfirm={handleConfirmNewVisit}
                    onCancel={() => setConfirmNew(false)}
                />
            )}

            {/* Visits section */}
            <div className="bo-card ph-visits-card">
                <div className="bo-card__header ph-visits-header">
                    <h2 className="bo-card__title">{t("patients.visitsTitle")}</h2>
                    <div className="ph-visits-actions">
                        {patient.patientCode && (
                            <button
                                className="btn btn--outline ph-visit-add-btn"
                                onClick={handleDownloadPdf}
                                disabled={pdfLoading}
                                title={t("patients.downloadPdf")}
                            >
                                {pdfLoading ? t("patients.pdfDownloading") : t("patients.downloadPdf")}
                            </button>
                        )}
                        {!mr && (
                            <button
                                className="btn btn--primary ph-visit-add-btn"
                                onClick={() => setShowStartHistory(true)}
                            >
                                <i className="bi bi-journal-plus"></i> {t("patients.startHistory")}
                            </button>
                        )}
                        {mr && !showNewForm && (
                            <button
                                className="btn btn--primary ph-visit-add-btn"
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

                {visits.map((v) => (
                    <div key={v.id} className="ph-visit-item">
                        <button
                            className="ph-visit-toggle"
                            onClick={() => setSelectedVisit(selectedVisit?.id === v.id ? null : v)}
                        >
                            <div className="ph-visit-toggle-left">
                                <span className="ph-visit-label">
                                    {t(`patients.visitType_${v.visitType}`)}  -  {format(new Date(v.visitDate), "dd/MM/yyyy")}
                                    <span className="ph-visit-complaint">{v.chiefComplaint}</span>
                                </span>
                            </div>
                            <div className="ph-visit-toggle-right">
                                {v.diagnoses.filter((d) => d.isPrimary).map((d) => (
                                    <span key={d.id} className="bo-badge bo-badge--confirmed ph-visit-dx-badge">
                                        {d.diagnosisName}
                                    </span>
                                ))}
                                <i className={`bi bi-chevron-${selectedVisit?.id === v.id ? "up" : "down"} ph-visit-chevron`}></i>
                            </div>
                        </button>

                        {selectedVisit?.id === v.id && (
                            <div className="ph-visit-detail">
                                <VisitDetailPanel visit={v} onClose={() => setSelectedVisit(null)} />
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}