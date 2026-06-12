import { useEffect, useState, type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import {
    getUsers, createUser, updateUser,
    toggleUserActive, deleteUser,
} from "../../services/userService";
import LoadingSpinner from "../../components/shared/LoadingSpinner";
import UserForm from "../../components/backoffice/users/UserForm";
import UsersTable from "../../components/backoffice/users/UsersTable";
import { usePageTitle } from "../../components/layout/BackofficeLayout";
import type { User, CreateUserPayload, UpdateUserPayload } from "../../types";

export default function Users() {
    const { t } = useTranslation();
    usePageTitle(t("users.pageTitle"), t("users.pageSubtitle"));

    const [loading, setLoading] = useState<boolean>(true);
    const [users, setUsers] = useState<User[]>([]);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [form, setForm] = useState<CreateUserPayload>({ fullName: "", email: "", role: "Doctor" });
    const [formError, setFormError] = useState<string | null>(null);
    const [showValidation, setShowVal] = useState<boolean>(false);
    const [saving, setSaving] = useState<boolean>(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const load = (): void => {
        setLoading(true);
        getUsers().then(setUsers).finally(() => setLoading(false));
    };
    useEffect(load, []);

    const handleChange =
        <K extends keyof CreateUserPayload>(field: K) =>
        (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
            setForm((f) => ({ ...f, [field]: e.target.value as CreateUserPayload[K] }));
        };

    const openAdd = (): void => {
        setForm({ fullName: "", email: "", role: "Doctor" });
        setEditingId(null);
        setShowVal(false);
        setFormError(null);
        setShowForm(true);
    };

    const openEdit = (user: User): void => {
        setForm({ fullName: user.fullName, email: user.email, role: user.role });
        setEditingId(user.id);
        setShowVal(false);
        setFormError(null);
        setShowForm(true);
    };

    const saveUser = async (): Promise<void> => {
        setShowVal(true);
        if (!form.fullName || !form.email) return;
        setSaving(true);
        setFormError(null);
        try {
            if (editingId !== null) {
                const payload: UpdateUserPayload = { fullName: form.fullName, email: form.email, role: form.role };
                await updateUser(editingId, payload);
            } else {
                await createUser(form);
            }
            setShowForm(false);
            setEditingId(null);
            load();
        } catch (e) {
            setFormError(`${t("users.errorSave")}${(e as Error).message}`);
        } finally {
            setSaving(false);
        }
    };

    const confirmDelete = async (id: number): Promise<void> => {
        await deleteUser(id);
        setDeletingId(null);
        load();
    };

    if (loading) return <LoadingSpinner message={t("users.loading")} />;

    return (
        <div className="bo-card">
            <div className="bo-card__header">
                <h2 className="bo-card__title">{t("users.cardTitle")}</h2>
                <button
                    className="btn btn--primary"
                    style={{ fontSize: "var(--text-xs)", padding: "0.45rem 1.1rem" }}
                    onClick={openAdd}
                >
                    {t("users.addUser")}
                </button>
            </div>

            {showForm && (
                <UserForm
                    form={form}
                    editingId={editingId}
                    saving={saving}
                    formError={formError}
                    showValidation={showValidation}
                    onChange={handleChange}
                    onSave={saveUser}
                    onCancel={() => setShowForm(false)}
                />
            )}

            <UsersTable
                users={users}
                deletingId={deletingId}
                onEdit={openEdit}
                onToggleActive={async (user) => { await toggleUserActive(user.id); load(); }}
                onDeleteRequest={(id) => setDeletingId(id)}
                onDeleteConfirm={confirmDelete}
                onDeleteCancel={() => setDeletingId(null)}
            />
        </div>
    );
}