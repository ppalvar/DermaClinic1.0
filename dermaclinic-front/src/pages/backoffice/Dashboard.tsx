import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { getAppointments } from "../../services/appointmentService";
import { getUsers } from "../../services/userService";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import StatsGrid from "../../components/backoffice/dashboard/StatsGrid";
import RecentRequestsTable from "../../components/backoffice/dashboard/RecentRequestsTable";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import type { Appointment, User } from "../../types";

interface DashboardStats {
    total: number;
    pending: number;
    confirmed: number;
    users: number;
}

export default function Dashboard() {
    const { t } = useTranslation();
    usePageTitle(t("dashboard.pageTitle"), t("dashboard.pageSubtitle"));

    const [loading, setLoading] = useState<boolean>(true);
    const [stats, setStats] = useState<DashboardStats>({ total: 0, pending: 0, confirmed: 0, users: 0 });
    const [recent, setRecent] = useState<Appointment[]>([]);

    useEffect(() => {
        Promise.all([getAppointments(), getUsers()])
            .then(([appointments, users]: [Appointment[], User[]]) => {
                setStats({
                    total: appointments.length,
                    pending: appointments.filter((a) => a.status === "Pending").length,
                    confirmed: appointments.filter((a) => a.status === "Confirmed").length,
                    users: users.length,
                });
                setRecent(appointments.slice(0, 5));
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <LoadingSpinner message={t("dashboard.loading")} />;

    return (
        <>
            <StatsGrid
                total={stats.total}
                pending={stats.pending}
                confirmed={stats.confirmed}
                users={stats.users}
            />
            <RecentRequestsTable appointments={recent} />
        </>
    );
}