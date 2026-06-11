import { useEffect, useState, type ChangeEvent } from 'react';
import {
    getAppointments,
    updateAppointment,
    deleteAppointment,
} from '../../services/appointmentService';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import { usePageTitle } from '../../components/layout/BackofficeLayout';
import { format } from 'date-fns';
import type { Appointment, AppointmentStatus } from '../../types';

const STATUSES: AppointmentStatus[] = ['Pending', 'Confirmed', 'Completed', 'Cancelled'];

export default function AppointmentRequests() {
    usePageTitle('Appointment Requests', 'Manage and respond to patient booking requests');

    const [loading, setLoading] = useState<boolean>(true);
    const [appointments, setAppts] = useState<Appointment[]>([]);
    const [filter, setFilter] = useState<AppointmentStatus | ''>('');
    const [expandedId, setExpandedId] = useState<number | null>(null);
    const [deletingId, setDeletingId] = useState<number | null>(null);
    const [notes, setNotes] = useState<Record<number, string>>({});

    const load = (): void => {
        setLoading(true);
        getAppointments()
            .then((data) => {
                setAppts(data);
                const n: Record<number, string> = {};
                data.forEach((a) => { n[a.id] = a.notes ?? ''; });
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

    if (loading) return <LoadingSpinner message="Loading appointment requests…" />;

    return (
        <>
            {/* Filter bar */}
            <div className="bo-card" style={{ marginBottom: 'var(--space-sm)' }}>
                <div className="bo-card__header" style={{ flexWrap: 'wrap', gap: 'var(--space-xs)' }}>
                    <h2 className="bo-card__title">Appointment Requests</h2>
                    <div style={{ display: 'flex', gap: 'var(--space-xs)', alignItems: 'center' }}>
                        <label style={{ fontFamily: 'var(--font-ui)', fontSize: 'var(--text-xs)', color: 'rgba(44,44,44,0.5)' }}>
                            Filter:
                        </label>
                        <select
                            className="bo-status-select"
                            value={filter}
                            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                                setFilter(e.target.value as AppointmentStatus | '')
                            }
                        >
                            <option value="">All Statuses</option>
                            {STATUSES.map((s) => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="bo-card">
                <div className="bo-table-wrap">
                    <table className="bo-table">
                        <thead>
                            <tr>
                                <th>#</th><th>Patient</th><th>Email</th>
                                <th>Date</th><th>Time</th><th>Status</th>
                                <th>Received</th><th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={8}>
                                        <div className="bo-empty">
                                            <span className="bo-empty__icon">📋</span>
                                            No appointment requests found.
                                        </div>
                                    </td>
                                </tr>
                            ) : filtered.map((a) => (
                                <>
                                    <tr key={a.id}>
                                        <td style={{ color: 'rgba(44,44,44,0.35)', fontSize: 'var(--text-xs)' }}>
                                            #{a.id}
                                        </td>
                                        <td><strong>{a.fullName}</strong></td>
                                        <td>{a.email}</td>
                                        <td>{format(new Date(a.preferredDate), 'dd MMM yyyy')}</td>
                                        <td style={{ fontFamily: 'var(--font-ui)', fontSize: 'var(--text-xs)' }}>
                                            {a.preferredTimeSlot}
                                        </td>
                                        <td>
                                            <select
                                                className="bo-status-select"
                                                value={a.status}
                                                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                                                    changeStatus(a.id, e.target.value as AppointmentStatus)
                                                }
                                            >
                                                {STATUSES.map((s) => <option key={s}>{s}</option>)}
                                            </select>
                                        </td>
                                        <td style={{ fontSize: 'var(--text-xs)', color: 'rgba(44,44,44,0.5)' }}>
                                            {format(new Date(a.createdAt), 'dd MMM yyyy HH:mm')}
                                        </td>
                                        <td>
                                            <div className="bo-actions">
                                                <button
                                                    className="bo-btn-icon bo-btn-icon--primary"
                                                    title={expandedId === a.id ? 'Collapse' : 'View details'}
                                                    onClick={() => setExpandedId(expandedId === a.id ? null : a.id)}
                                                >
                                                    {expandedId === a.id ? '▲' : '▼'}
                                                </button>
                                                {deletingId === a.id ? (
                                                    <div className="bo-confirm">
                                                        Delete?
                                                        <button className="bo-btn-icon bo-btn-icon--danger" onClick={() => confirmDelete(a.id)}>✓</button>
                                                        <button className="bo-btn-icon" onClick={() => setDeletingId(null)}>✕</button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        className="bo-btn-icon bo-btn-icon--danger"
                                                        title="Delete"
                                                        onClick={() => setDeletingId(a.id)}
                                                    >
                                                        🗑
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>

                                    {expandedId === a.id && (
                                        <tr key={`${a.id}-detail`} className="bo-detail-row">
                                            <td colSpan={8}>
                                                <div className="bo-detail-grid">
                                                    {a.phone && (
                                                        <div className="bo-detail-item">
                                                            <span className="bo-detail-item__label">Phone</span>
                                                            <span className="bo-detail-item__value">{a.phone}</span>
                                                        </div>
                                                    )}
                                                    {a.reasonForVisit && (
                                                        <div className="bo-detail-item">
                                                            <span className="bo-detail-item__label">Reason for Visit</span>
                                                            <span className="bo-detail-item__value">{a.reasonForVisit}</span>
                                                        </div>
                                                    )}
                                                    {a.referralSource && (
                                                        <div className="bo-detail-item">
                                                            <span className="bo-detail-item__label">Referral Source</span>
                                                            <span className="bo-detail-item__value">{a.referralSource}</span>
                                                        </div>
                                                    )}
                                                    {a.languagePreference && (
                                                        <div className="bo-detail-item">
                                                            <span className="bo-detail-item__label">Language</span>
                                                            <span className="bo-detail-item__value">
                                                                {a.languagePreference.toUpperCase()}
                                                            </span>
                                                        </div>
                                                    )}
                                                </div>

                                                <div style={{ marginTop: 'var(--space-sm)' }}>
                                                    <div className="form-group">
                                                        <label className="form-label">Internal Notes</label>
                                                        <textarea
                                                            className="form-textarea"
                                                            rows={2}
                                                            placeholder="Add notes visible only to staff…"
                                                            value={notes[a.id] ?? ''}
                                                            onChange={(e) =>
                                                                setNotes((n) => ({ ...n, [a.id]: e.target.value }))
                                                            }
                                                        />
                                                    </div>
                                                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                                                        <button
                                                            className="btn btn--primary"
                                                            style={{ fontSize: 'var(--text-xs)', padding: '0.4rem 1rem' }}
                                                            onClick={() => saveNotes(a.id)}
                                                        >
                                                            Save Notes
                                                        </button>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                    )}
                                </>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}