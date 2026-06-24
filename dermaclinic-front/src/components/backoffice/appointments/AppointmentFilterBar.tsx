import { type ChangeEvent } from "react";
import { useTranslation } from "react-i18next";
import type { AppointmentStatus } from "../../../types";

const STATUSES: AppointmentStatus[] = ["Pending", "Confirmed", "Completed", "Cancelled"];

interface AppointmentFilterBarProps {
    value: AppointmentStatus | "";
    onChange: (val: AppointmentStatus | "") => void;
}

export default function AppointmentFilterBar({ value, onChange }: AppointmentFilterBarProps) {
    const { t } = useTranslation();

    return (
        <div className="bo-card bo-filter-bar">
            <div className="bo-card__header bo-filter-bar__header">
                <h2 className="bo-card__title">{t("appointments.cardTitle")}</h2>
                <div className="bo-filter-bar__controls">
                    <label className="bo-filter-bar__label">
                        {t("appointments.filterLabel")}
                    </label>
                    <select
                        className="bo-status-select"
                        value={value}
                        onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                            onChange(e.target.value as AppointmentStatus | "")
                        }
                    >
                        <option value="">{t("appointments.filterAll")}</option>
                        {STATUSES.map((s) => <option key={s}>{s}</option>)}
                    </select>
                </div>
            </div>
        </div>
    );
}