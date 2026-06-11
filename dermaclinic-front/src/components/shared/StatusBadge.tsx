import type { StatusBadgeProps } from '../../types';

const classMap: Record<string, string> = {
    Pending: 'bo-badge bo-badge--pending',
    Confirmed: 'bo-badge bo-badge--confirmed',
    Completed: 'bo-badge bo-badge--completed',
    Cancelled: 'bo-badge bo-badge--cancelled',
    Admin: 'bo-badge bo-badge--admin',
    Doctor: 'bo-badge bo-badge--confirmed',
    active: 'bo-badge bo-badge--active',
    inactive: 'bo-badge bo-badge--inactive',
};

export default function StatusBadge({ status }: StatusBadgeProps) {
    return (
        <span className={classMap[status] ?? 'bo-badge'}>
            {status}
        </span>
    );
}