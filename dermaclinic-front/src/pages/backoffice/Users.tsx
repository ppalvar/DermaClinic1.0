import { useEffect, useState, type ChangeEvent } from 'react';
import {
    getUsers, createUser, updateUser,
    toggleUserActive, deleteUser,
} from '../../services/userService';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import StatusBadge from '../../components/shared/StatusBadge';
import { usePageTitle } from '../../components/layout/BackofficeLayout';
import { format } from 'date-fns';
import type { User, CreateUserPayload, UpdateUserPayload, UserRole } from '../../types';

type UserForm = CreateUserPayload; // same shape for create and update

const EMPTY_FORM: UserForm = { fullName: '', email: '', role: 'Doctor' };

export default function Users() {
    usePageTitle('Users', 'Manage clinic staff and administrators');

    const [loading, setLoading] = useState<boolean>(true);
    const [users, setUsers] = useState<User[]>([]);
    const [showForm, setShowForm] = useState<boolean>(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [form, setForm] = useState<UserForm>(EMPTY_FORM);
    const [formError, setFormError] = useState<string | null>(null);
    const [showValidation, setShowVal] = useState<boolean>(false);
    const [saving, setSaving] = useState<boolean>(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const load = (): void => {
        setLoading(true);
        getUsers().then(setUsers).finally(() => setLoading(false));
    };
    useEffect(load, []);

    const setF =
        <K extends keyof UserForm>(field: K) =>
            (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                setForm((f) => ({ ...f, [field]: e.target.value as UserForm[K] }));
            };

    const openAdd = (): void => {
        setForm(EMPTY_FORM);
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
            setFormError(`Could not save: ${(e as Error).message}`);
        } finally {
            setSaving(false);
        }
    };

    const confirmDelete = async (id: number): Promise<void> => {
        await deleteUser(id);
        setDeletingId(null);
        load();
    };

    const fieldClass = (val: string): string =>
        `form-input${showValidation && !val ? ' form-input--error' : ''}`;

    const roleBadge = (role: UserRole): string =>
        role === 'Admin' ? 'bo-badge bo-badge--admin' : 'bo-badge bo-badge--confirmed';

    if (loading) return <LoadingSpinner message="Loading users…" />;

    return (
        <div className="bo-card">
            <div className="bo-card__header">
                <h2 className="bo-card__title">Users</h2>
                <button
                    className="btn btn--primary"
                    style={{ fontSize: 'var(--text-xs)', padding: '0.45rem 1.1rem' }}
                    onClick={openAdd}
                >
                    + Add User
                </button>
            </div>

            {showForm && (
                <div className="bo-form-panel">
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-base)', color: 'var(--color-primary)', margin: 0 }}>
                        {editingId !== null ? 'Edit User' : 'New User'}
                    </h3>
                    {formError && <p className="modal-box__error" role="alert">{formError}</p>}

                    <div className="bo-form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="u-name">Full Name *</label>
                            <input
                                id="u-name" type="text"
                                className={fieldClass(form.fullName)}
                                placeholder="Jane Doe"
                                value={form.fullName}
                                onChange={setF('fullName')}
                            />
                            {showValidation && !form.fullName && (
                                <span className="form-error">Name is required.</span>
                            )}
                        </div>
                        <div className="form-group">
                            <label className="form-label" htmlFor="u-email">Email *</label>
                            <input
                                id="u-email" type="email"
                                className={fieldClass(form.email)}
                                placeholder="jane@clinic.com"
                                value={form.email}
                                onChange={setF('email')}
                            />
                            {showValidation && !form.email && (
                                <span className="form-error">Email is required.</span>
                            )}
                        </div>
                    </div>

                    <div className="bo-form-row">
                        <div className="form-group">
                            <label className="form-label" htmlFor="u-role">Role *</label>
                            <select id="u-role" className="form-select" value={form.role} onChange={setF('role')}>
                                <option value="Doctor">Doctor</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                        <div className="form-group" style={{ justifyContent: 'flex-end', flexDirection: 'row', alignItems: 'flex-end', gap: 'var(--space-xs)' }}>
                            <button
                                className="btn btn--primary"
                                onClick={saveUser}
                                disabled={saving}
                                style={{ fontSize: 'var(--text-xs)' }}
                            >
                                {editingId !== null ? 'Save Changes' : 'Create'}
                            </button>
                            <button
                                className="btn btn--outline"
                                onClick={() => setShowForm(false)}
                                style={{ fontSize: 'var(--text-xs)' }}
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="bo-table-wrap">
                <table className="bo-table">
                    <thead>
                        <tr>
                            <th>#</th><th>Name</th><th>Email</th><th>Role</th>
                            <th>Status</th><th>Created</th><th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.length === 0 ? (
                            <tr>
                                <td colSpan={7}>
                                    <div className="bo-empty">
                                        <span className="bo-empty__icon">👥</span>
                                        No users found. Add one above.
                                    </div>
                                </td>
                            </tr>
                        ) : users.map((user) => (
                            <tr key={user.id}>
                                <td style={{ color: 'rgba(44,44,44,0.35)', fontSize: 'var(--text-xs)' }}>
                                    #{user.id}
                                </td>
                                <td><strong>{user.fullName}</strong></td>
                                <td>{user.email}</td>
                                <td><span className={roleBadge(user.role)}>{user.role}</span></td>
                                <td>
                                    <StatusBadge status={user.isActive ? 'active' : 'inactive'} />
                                </td>
                                <td style={{ fontSize: 'var(--text-xs)', color: 'rgba(44,44,44,0.5)' }}>
                                    {format(new Date(user.createdAt), 'dd MMM yyyy')}
                                </td>
                                <td>
                                    {deletingId === user.id ? (
                                        <div className="bo-confirm">
                                            Delete?
                                            <button className="bo-btn-icon bo-btn-icon--danger" onClick={() => confirmDelete(user.id)}>✓</button>
                                            <button className="bo-btn-icon" onClick={() => setDeletingId(null)}>✕</button>
                                        </div>
                                    ) : (
                                        <div className="bo-actions">
                                            <button
                                                className="bo-btn-icon bo-btn-icon--primary"
                                                title="Edit"
                                                onClick={() => openEdit(user)}
                                            >
                                                ✎
                                            </button>
                                            <button
                                                className="bo-btn-icon"
                                                title={user.isActive ? 'Deactivate' : 'Activate'}
                                                onClick={async () => { await toggleUserActive(user.id); load(); }}
                                            >
                                                {user.isActive ? '⊘' : '✓'}
                                            </button>
                                            <button
                                                className="bo-btn-icon bo-btn-icon--danger"
                                                title="Delete"
                                                onClick={() => setDeletingId(user.id)}
                                            >
                                                🗑
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}