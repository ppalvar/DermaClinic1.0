import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import StatusBadge from "../../shared/StatusBadge";
import { format } from "date-fns";
import type { Appointment } from "../../../types";

interface RecentRequestsTableProps {
    appointments: Appointment[];
}

export default function RecentRequestsTable({ appointments }: RecentRequestsTableProps) {
    const { t } = useTranslation();

    return (
        <div className="bo-card">
            <div className="bo-card__header">
                <h2 className="bo-card__title">{t("dashboard.recentRequests")}</h2>
                <Link
                    to="/backoffice/appointments"
                    className="btn btn--outline"
                    style={{ fontSize: "var(--text-xs)" }}
                >
                    {t("dashboard.viewAll")}
                </Link>
            </div>
            <div className="bo-table-wrap">
                <table className="bo-table">
                    <thead>
                        <tr>
                            <th>{t("dashboard.colPatient")}</th>
                            <th>{t("dashboard.colEmail")}</th>
                            <th>{t("dashboard.colDate")}</th>
                            <th>{t("dashboard.colStatus")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length === 0 ? (
                            <tr>
                                <td colSpan={4} className="bo-empty">
                                    {t("dashboard.noRequests")}
                                </td>
                            </tr>
                        ) : (
                            appointments.map((a) => (
                                <tr key={a.id}>
                                    <td>{a.fullName}</td>
                                    <td>{a.email}</td>
                                    <td>{format(new Date(a.preferredDate), "dd MMM yyyy")}</td>
                                    <td><StatusBadge status={a.status} /></td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}