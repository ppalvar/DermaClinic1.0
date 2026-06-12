import { type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import AppointmentDetailRow from "./AppointmentDetailRow";
import type { Appointment, AppointmentStatus } from "../../../types";

const STATUSES: AppointmentStatus[] = ["Pending", "Confirmed", "Completed", "Cancelled"];

interface AppointmentTableProps {
    appointments: Appointment[];
    expandedId: number | null;
    deletingId: number | null;
    notes: Record<number, string>;
    onToggleExpand: (id: number) => void;
    onChangeStatus: (id: number, status: AppointmentStatus) => void;
    onNotesChange: (id: number, val: string) => void;
    onSaveNotes: (id: number) => void;
    onDeleteRequest: (id: number) => void;
    onDeleteConfirm: (id: number) => void;
    onDeleteCancel: () => void;
}

export default function AppointmentTable({
    appointments,
    expandedId,
    deletingId,
    notes,
    onToggleExpand,
    onChangeStatus,
    onNotesChange,
    onSaveNotes,
    onDeleteRequest,
    onDeleteConfirm,
    onDeleteCancel,
}: AppointmentTableProps) {
    const { t } = useTranslation();

    return (
        <div className="bo-card">
            <div className="bo-table-wrap">
                <table className="bo-table">
                    <thead>
                        <tr>
                            <th>{t("appointments.colId")}</th>
                            <th>{t("appointments.colPatient")}</th>
                            <th>{t("appointments.colEmail")}</th>
                            <th>{t("appointments.colDate")}</th>
                            <th>{t("appointments.colTime")}</th>
                            <th>{t("appointments.colStatus")}</th>
                            <th>{t("appointments.colReceived")}</th>
                            <th>{t("appointments.colActions")}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.length === 0 ? (
                            <tr>
                                <td colSpan={8}>
                                    <div className="bo-empty">
                                        <span className="bo-empty__icon"><i className="bi bi-mailbox-flag"></i></span>
                                        {t("appointments.noResults")}
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            appointments.map((a) => (
                                <>
                                    <tr key={a.id}>
                                        <td style={{ color: "rgba(44,44,44,0.35)", fontSize: "var(--text-xs)" }}>
                                            #{a.id}
                                        </td>
                                        <td><strong>{a.fullName}</strong></td>
                                        <td>{a.email}</td>
                                        <td>{format(new Date(a.preferredDate), "dd MMM yyyy")}</td>
                                        <td style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-xs)" }}>
                                            {a.preferredTimeSlot}
                                        </td>
                                        <td>
                                            <select
                                                className="bo-status-select"
                                                value={a.status}
                                                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                                                    onChangeStatus(a.id, e.target.value as AppointmentStatus)
                                                }
                                            >
                                                {STATUSES.map((s) => <option key={s}>{s}</option>)}
                                            </select>
                                        </td>
                                        <td style={{ fontSize: "var(--text-xs)", color: "rgba(44,44,44,0.5)" }}>
                                            {format(new Date(a.createdAt), "dd MMM yyyy HH:mm")}
                                        </td>
                                        <td>
                                            <div className="bo-actions">
                                                <button
                                                    className="bo-btn-icon bo-btn-icon--primary"
                                                    title={expandedId === a.id ? t("appointments.tooltipCollapse") : t("appointments.tooltipExpand")}
                                                    onClick={() => onToggleExpand(a.id)}
                                                >
                                                    <i className={`bi bi-${expandedId === a.id ? "dash" : "plus"}`}></i>
                                                </button>
                                                {deletingId === a.id ? (
                                                    <div className="bo-confirm">
                                                        {t("appointments.confirmDelete")}
                                                        <button className="bo-btn-icon bo-btn-icon--danger" onClick={() => onDeleteConfirm(a.id)}>
                                                            {t("appointments.confirmYes")}
                                                        </button>
                                                        <button className="bo-btn-icon" onClick={onDeleteCancel}>
                                                            {t("appointments.confirmNo")}
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        className="bo-btn-icon bo-btn-icon--danger"
                                                        title={t("appointments.tooltipDelete")}
                                                        onClick={() => onDeleteRequest(a.id)}
                                                    >
                                                        <i className="bi bi-trash"></i>
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                    {expandedId === a.id && (
                                        <AppointmentDetailRow
                                            key={`${a.id}-detail`}
                                            appointment={a}
                                            notes={notes[a.id] ?? ""}
                                            onNotesChange={(v) => onNotesChange(a.id, v)}
                                            onSaveNotes={() => onSaveNotes(a.id)}
                                        />
                                    )}
                                </>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}