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
        <div className="bo-card" style={{ marginBottom: "var(--space-sm)" }}>
            <div className="bo-card__header" style={{ flexWrap: "wrap", gap: "var(--space-xs)" }}>
                <h2 className="bo-card__title">{t("appointments.cardTitle")}</h2>
                <div style={{ display: "flex", gap: "var(--space-xs)", alignItems: "center" }}>
                    <label style={{ fontFamily: "var(--font-ui)", fontSize: "var(--text-xs)", color: "rgba(44,44,44,0.5)" }}>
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