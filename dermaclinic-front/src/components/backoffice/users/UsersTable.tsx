import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import StatusBadge from "../../shared/StatusBadge";
import type { User, UserRole } from "../../../types";

interface UsersTableProps {
    users: User[];
    deletingId: number | null;
    onEdit: (user: User) => void;
    onToggleActive: (user: User) => void;
    onDeleteRequest: (id: number) => void;
    onDeleteConfirm: (id: number) => void;
    onDeleteCancel: () => void;
}

const roleBadge = (role: UserRole): string =>
    role === "Admin" ? "bo-badge bo-badge--admin" : "bo-badge bo-badge--confirmed";

export default function UsersTable({
    users,
    deletingId,
    onEdit,
    onToggleActive,
    onDeleteRequest,
    onDeleteConfirm,
    onDeleteCancel,
}: UsersTableProps) {
    const { t } = useTranslation();

    return (
        <div className="bo-table-wrap">
            <table className="bo-table">
                <thead>
                    <tr>
                        <th>{t("users.colId")}</th>
                        <th>{t("users.colName")}</th>
                        <th>{t("users.colEmail")}</th>
                        <th>{t("users.colRole")}</th>
                        <th>{t("users.colStatus")}</th>
                        <th>{t("users.colCreated")}</th>
                        <th>{t("users.colActions")}</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length === 0 ? (
                        <tr>
                            <td colSpan={7}>
                                <div className="bo-empty">
                                    <span className="bo-empty__icon"><i className="bi bi-mailbox-flag"></i></span>
                                    {t("users.noUsers")}
                                </div>
                            </td>
                        </tr>
                    ) : (
                        users.map((user) => (
                            <tr key={user.id}>
                                <td style={{ color: "rgba(44,44,44,0.35)", fontSize: "var(--text-xs)" }}>
                                    #{user.id}
                                </td>
                                <td><strong>{user.fullName}</strong></td>
                                <td>{user.email}</td>
                                <td><span className={roleBadge(user.role)}>{user.role}</span></td>
                                <td>
                                    <StatusBadge status={user.isActive ? "active" : "inactive"} />
                                </td>
                                <td style={{ fontSize: "var(--text-xs)", color: "rgba(44,44,44,0.5)" }}>
                                    {format(new Date(user.createdAt), "dd MMM yyyy")}
                                </td>
                                <td>
                                    {deletingId === user.id ? (
                                        <div className="bo-confirm">
                                            {t("users.confirmDelete")}
                                            <button className="bo-btn-icon bo-btn-icon--danger" onClick={() => onDeleteConfirm(user.id)}>
                                                {t("users.confirmYes")}
                                            </button>
                                            <button className="bo-btn-icon" onClick={onDeleteCancel}>
                                                {t("users.confirmNo")}
                                            </button>
                                        </div>
                                    ) : (
                                        <div className="bo-actions">
                                            <button
                                                className="bo-btn-icon bo-btn-icon--primary"
                                                title={t("users.tooltipEdit")}
                                                onClick={() => onEdit(user)}
                                            >
                                                <i className="bi bi-pencil"></i>
                                            </button>
                                            <button
                                                className="bo-btn-icon"
                                                title={user.isActive ? t("users.tooltipDeactivate") : t("users.tooltipActivate")}
                                                onClick={() => onToggleActive(user)}
                                            >
                                                <i className={`bi bi-eye${user.isActive ? "" : "-slash"}`}></i>
                                            </button>
                                            <button
                                                className="bo-btn-icon bo-btn-icon--danger"
                                                title={t("users.tooltipDelete")}
                                                onClick={() => onDeleteRequest(user.id)}
                                            >
                                                <i className="bi bi-trash"></i>
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
}