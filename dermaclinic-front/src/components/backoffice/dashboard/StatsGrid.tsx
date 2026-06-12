import { useTranslation } from "react-i18next";

interface StatCard {
    labelKey: string;
    value: number;
    subKey: string;
}

interface StatsGridProps {
    total: number;
    pending: number;
    confirmed: number;
    users: number;
}

export default function StatsGrid({ total, pending, confirmed, users }: StatsGridProps) {
    const { t } = useTranslation();

    const cards: StatCard[] = [
        { labelKey: "dashboard.statTotalUsers",  value: users,     subKey: "dashboard.statTotalUsersSub" },
        { labelKey: "dashboard.statPending",      value: pending,   subKey: "dashboard.statPendingSub" },
        { labelKey: "dashboard.statConfirmed",    value: confirmed, subKey: "dashboard.statConfirmedSub" },
        { labelKey: "dashboard.statTotal",        value: total,     subKey: "dashboard.statTotalSub" },
    ];

    return (
        <div className="bo-stats">
            {cards.map((s) => (
                <div key={s.labelKey} className="bo-stat-card">
                    <span className="bo-stat-card__label">{t(s.labelKey)}</span>
                    <span className="bo-stat-card__value">{s.value}</span>
                    <span className="bo-stat-card__sub">{t(s.subKey)}</span>
                </div>
            ))}
        </div>
    );
}