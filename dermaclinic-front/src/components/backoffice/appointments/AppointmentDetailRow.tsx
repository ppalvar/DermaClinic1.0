import { useTranslation } from "react-i18next";
import type { Appointment } from "../../../types";

interface AppointmentDetailRowProps {
    appointment: Appointment;
    notes: string;
    onNotesChange: (val: string) => void;
    onSaveNotes: () => void;
}

export default function AppointmentDetailRow({
    appointment: a,
    notes,
    onNotesChange,
    onSaveNotes,
}: AppointmentDetailRowProps) {
    const { t } = useTranslation();

    return (
        <tr className="bo-detail-row">
            <td colSpan={8}>
                <div className="bo-detail-grid">
                    {a.phone && (
                        <div className="bo-detail-item">
                            <span className="bo-detail-item__label">{t("appointments.detailPhone")}</span>
                            <span className="bo-detail-item__value">{a.phone}</span>
                        </div>
                    )}
                    {a.reasonForVisit && (
                        <div className="bo-detail-item">
                            <span className="bo-detail-item__label">{t("appointments.detailReason")}</span>
                            <span className="bo-detail-item__value bo-detail-item__overflow">{a.reasonForVisit}</span>
                        </div> 
                    )}
                    {a.referralSource && (
                        <div className="bo-detail-item">
                            <span className="bo-detail-item__label">{t("appointments.detailReferral")}</span>
                            <span className="bo-detail-item__value">{a.referralSource}</span>
                        </div>
                    )}
                    {a.languagePreference && (
                        <div className="bo-detail-item">
                            <span className="bo-detail-item__label">{t("appointments.detailLanguage")}</span>
                            <span className="bo-detail-item__value">{a.languagePreference.toUpperCase()}</span>
                        </div>
                    )}
                </div>

                <div style={{ marginTop: "var(--space-sm)" }}>
                    <div className="form-group">
                        <label className="form-label">{t("appointments.internalNotes")}</label>
                        <textarea
                            className="form-textarea"
                            rows={2}
                            placeholder={t("appointments.notesPlaceholder")}
                            value={notes}
                            onChange={(e) => onNotesChange(e.target.value)}
                        />
                    </div>
                    <div style={{ display: "flex", justifyContent: "flex-end", marginTop: "0.5rem" }}>
                        <button
                            className="btn btn--primary"
                            style={{ fontSize: "var(--text-xs)", padding: "0.4rem 1rem" }}
                            onClick={onSaveNotes}
                        >
                            {t("appointments.saveNotes")}
                        </button>
                    </div>
                </div>
            </td>
        </tr>
    );
}