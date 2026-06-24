import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import type { Patient } from "../../../types/clinical";

interface PatientsTableProps {
    patients: Patient[];
    onViewMore: (patient: Patient) => void;
}

const photoTypeLabel = (t: string | null): string => {
    if (!t) return " - ";
    const map: Record<string, string> = {
        TypeI: "I", TypeII: "II", TypeIII: "III",
        TypeIV: "IV", TypeV: "V", TypeVI: "VI",
    };
    return `Fitzpatrick ${map[t] ?? t}`;
};

export default function PatientsTable({ patients, onViewMore }: PatientsTableProps) {
    const { t } = useTranslation();

    return (
        <div className="bo-table-wrap">
            <table className="bo-table">
                <thead>
                    <tr>
                        <th>{t("patients.colCode")}</th>
                        <th>{t("patients.colName")}</th>
                        <th>{t("patients.colDocument")}</th>
                        <th>{t("patients.colAge")}</th>
                        <th>{t("patients.colSex")}</th>
                        <th>{t("patients.colPhototype")}</th>
                        <th>{t("patients.colVisits")}</th>
                        <th>{t("patients.colRegistered")}</th>
                        <th>{t("patients.colActions")}</th>
                    </tr>
                </thead>
                <tbody>
                    {patients.length === 0 ? (
                        <tr>
                            <td colSpan={9}>
                                <div className="bo-empty">
                                    <span className="bo-empty__icon"><i className="bi bi-person-x"></i></span>
                                    {t("patients.noPatients")}
                                </div>
                            </td>
                        </tr>
                    ) : (
                        patients.map((p) => (
                            <tr key={p.id}>
                                <td className="patients-code-cell">{p.patientCode}</td>
                                <td><strong>{p.fullName}</strong></td>
                                <td className="bo-table__time-cell">
                                    <span className="bo-badge bo-badge--neutral">{p.documentType}</span>
                                    &nbsp;{p.documentNumber}
                                </td>
                                <td>{p.ageYears} {t("patients.years")}</td>
                                <td>{t(`patients.sex_${p.biologicalSex}`)}</td>
                                <td className="bo-table__time-cell">{photoTypeLabel(p.skinPhototype)}</td>
                                <td>
                                    {p.hasMedicalRecord
                                        ? <span className="bo-badge bo-badge--confirmed">{t("patients.hasRecord")}</span>
                                        : <span className="bo-badge bo-badge--pending">{t("patients.noRecord")}</span>
                                    }
                                </td>
                                <td className="bo-table__received-cell">
                                    {format(new Date(p.createdAt), "dd MMM yyyy")}
                                </td>
                                <td>
                                    <button
                                        className="btn btn--outline patients-view-btn"
                                        onClick={() => onViewMore(p)}
                                    >
                                        <i className="bi bi-folder2-open"></i> {t("patients.viewMore")}
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}