import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { getPatients } from "../../services/clinicalHistoryService";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import PatientsTable from "../../components/backoffice/patients/PatientsTable";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import type { Patient } from "../../types/clinical";

export default function Patients() {
    const { t } = useTranslation();
    usePageTitle(t("patients.pageTitle"), t("patients.pageSubtitle"));

    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [patients, setPatients] = useState<Patient[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        getPatients()
            .then(setPatients)
            .finally(() => setLoading(false));
    }, []);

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
                        style={{
                            padding: "0.4rem 0.7rem",
                            border: "1px solid rgba(0,0,0,0.15)",
                            borderRadius: 6,
                            fontSize: "var(--text-sm)",
                            width: 220,
                        }}
                    />
                </div>
            </div>

            <PatientsTable
                patients={filtered}
                onViewMore={p => navigate(`/backoffice/patients/${p.id}`)}
            />
        </div>
    );
}