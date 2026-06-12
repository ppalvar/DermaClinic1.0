import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
    getAppointments,
    updateAppointment,
    deleteAppointment,
} from "../../services/appointmentService";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import AppointmentFilterBar from "../../components/backoffice/appointments/AppointmentFilterBar";
import AppointmentTable from "../../components/backoffice/appointments/AppointmentTable";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import type { Appointment, AppointmentStatus } from "../../types";

export default function AppointmentRequests() {
    const { t } = useTranslation();
    usePageTitle(t("appointments.pageTitle"), t("appointments.pageSubtitle"));

    const [loading, setLoading] = useState<boolean>(true);
    const [appointments, setAppts] = useState<Appointment[]>([]);
    const [filter, setFilter] = useState<AppointmentStatus | "">("");
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [notes, setNotes] = useState<Record<number, string>>({});

    const load = (): void => {
        setLoading(true);
        getAppointments()
            .then((data) => {
                setAppts(data);
                const n: Record<number, string> = {};
                data.forEach((a) => { n[a.id] = a.notes ?? ""; });
                setNotes(n);
            })
            .finally(() => setLoading(false));
    };

    useEffect(load, []);

    const changeStatus = async (id: number, status: AppointmentStatus): Promise<void> => {
        await updateAppointment(id, { status });
        load();
    };

    const saveNotes = async (id: number): Promise<void> => {
        await updateAppointment(id, { notes: notes[id] });
    };

    const confirmDelete = async (id: number): Promise<void> => {
        await deleteAppointment(id);
        setDeletingId(null);
        setExpandedId(null);
        load();
    };

    const filtered: Appointment[] = filter
        ? appointments.filter((a) => a.status === filter)
        : appointments;

    if (loading) return <LoadingSpinner message={t("appointments.loading")} />;

    return (
        <>
            <AppointmentFilterBar value={filter} onChange={setFilter} />
            <AppointmentTable
                appointments={filtered}
                expandedId={expandedId}
                deletingId={deletingId}
                notes={notes}
                onToggleExpand={(id) => setExpandedId(expandedId === id ? null : id)}
                onChangeStatus={changeStatus}
                onNotesChange={(id, val) => setNotes((n) => ({ ...n, [id]: val }))}
                onSaveNotes={saveNotes}
                onDeleteRequest={(id) => setDeletingId(id)}
                onDeleteConfirm={confirmDelete}
                onDeleteCancel={() => setDeletingId(null)}
            />
        </>
    );
}