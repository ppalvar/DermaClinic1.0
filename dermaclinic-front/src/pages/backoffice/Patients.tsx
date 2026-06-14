import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getPatients, createPatient } from "../../services/clinicalHistoryService";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import PatientsTable from "../../components/backoffice/patients/PatientsTable";
import NewPatientForm from "../../components/backoffice/patients/NewPatientForm";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import type { Patient } from "../../types/clinical";

export default function Patients() {
    const { t } = useTranslation();
    usePageTitle(t("patients.pageTitle"), t("patients.pageSubtitle"));

    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [patients, setPatients] = useState<Patient[]>([]);
    const [search, setSearch] = useState("");
    const [showNew, setShowNew] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    const loadPatients = () => {
        getPatients()
            .then(setPatients)
            .finally(() => setLoading(false));
    };

    useEffect(() => { loadPatients(); }, []);

    const filtered = patients.filter(p =>
        p.fullName.toLowerCase().includes(search.toLowerCase()) ||
        p.documentNumber.includes(search)
    );

    if (loading) return <LoadingSpinner message={t("patients.loading")} />;

    return (
        <div className="bo-card">
            <div className="bo-card__header">
                <h2 className="bo-card__title">{t("patients.cardTitle")}</h2>
                <div style={{ display: "flex", gap: "0.6rem", alignItems: "center" }}>
                    <input
                        type="search"
                        placeholder={t("patients.searchPlaceholder")}
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="patients-search-input"
                    />
                    <button
                        className="btn btn--primary"
                        style={{ fontSize: "var(--text-xs)", padding: "0.45rem 1rem", whiteSpace: "nowrap" }}
                        onClick={() => setShowNew(true)}
                    >
                        + {t("patients.newPatient")}
                    </button>
                </div>
            </div>

            {showNew && (
                <div className="ph-modal-overlay">
                    <div className="ph-modal-box">
                        <NewPatientForm
                            onSubmit={async (payload) => {
                                setSaving(true); setSaveError(null);
                                try {
                                    const p = await createPatient(payload);
                                    setShowNew(false);
                                    navigate(`/backoffice/patients/${p.id}`);
                                } catch (e) {
                                    setSaveError(`${t("patients.errorSave")} ${(e as Error).message}`);
                                } finally { setSaving(false); }
                            }}
                            onCancel={() => setShowNew(false)}
                            saving={saving}
                            error={saveError}
                        />
                    </div>
                </div>
            )}

            <PatientsTable
                patients={filtered}
                onViewMore={p => navigate(`/backoffice/patients/${p.id}`)}
            />
        </div>
    );
}