import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAppointments } from '../../services/appointmentService';
import { getUsers } from '../../services/userService';
import LoadingSpinner from '../../components/shared/LoadingSpinner';
import StatusBadge from '../../components/shared/StatusBadge';
import { usePageTitle } from '../../components/layout/BackofficeLayout';
import { format } from 'date-fns';
import type { Appointment, User } from '../../types';

interface DashboardStats {
    total: number;
    pending: number;
    confirmed: number;
    users: number;
}

export default function Dashboard() {
    usePageTitle('Dashboard', "Overview of your clinic's activity");

    const [loading, setLoading] = useState<boolean>(true);
    const [stats, setStats] = useState<DashboardStats>({ total: 0, pending: 0, confirmed: 0, users: 0 });
    const [recent, setRecent] = useState<Appointment[]>([]);

    useEffect(() => {
        Promise.all([getAppointments(), getUsers()])
            .then(([appointments, users]: [Appointment[], User[]]) => {
                setStats({
                    total: appointments.length,
                    pending: appointments.filter((a) => a.status === 'Pending').length,
                    confirmed: appointments.filter((a) => a.status === 'Confirmed').length,
                    users: users.length,
                });
                setRecent(appointments.slice(0, 5));
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <LoadingSpinner message="Loading…" />;

    const statCards: Array<{ label: string; value: number; sub: string }> = [
        { label: 'Total Users', value: stats.users, sub: 'Registered in system' },
        { label: 'Pending Requests', value: stats.pending, sub: 'Awaiting confirmation' },
        { label: 'Confirmed', value: stats.confirmed, sub: 'Upcoming appointments' },
        { label: 'Total Appointments', value: stats.total, sub: 'All time' },
    ];

    return (
        <>
            <div className="bo-stats">
                {statCards.map((s) => (
                    <div key={s.label} className="bo-stat-card">
                        <span className="bo-stat-card__label">{s.label}</span>
                        <span className="bo-stat-card__value">{s.value}</span>
                        <span className="bo-stat-card__sub">{s.sub}</span>
                    </div>
                ))}
            </div>

            <div className="bo-card">
                <div className="bo-card__header">
                    <h2 className="bo-card__title">Recent Requests</h2>
                    <Link
                        to="/backoffice/appointments"
                        className="btn btn--outline"
                        style={{ fontSize: 'var(--text-xs)' }}
                    >
                        View all
                    </Link>
                </div>
                <div className="bo-table-wrap">
                    <table className="bo-table">
                        <thead>
                            <tr>
                                <th>Patient</th><th>Email</th><th>Date</th><th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {recent.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="bo-empty">No appointment requests yet.</td>
                                </tr>
                            ) : recent.map((a) => (
                                <tr key={a.id}>
                                    <td>{a.fullName}</td>
                                    <td>{a.email}</td>
                                    <td>{format(new Date(a.preferredDate), 'dd MMM yyyy')}</td>
                                    <td><StatusBadge status={a.status} /></td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}