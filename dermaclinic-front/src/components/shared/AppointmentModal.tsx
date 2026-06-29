import { useState } from "react";
import { useTranslation } from "react-i18next";
import { createAppointment } from "../../services/appointmentService";
import PhoneInputModule from 'react-phone-input-2';
const PhoneInput = (PhoneInputModule as any).default
import 'react-phone-input-2/lib/style.css';
import type {
    AppointmentModalProps,
    CreateAppointmentPayload,
    TimeSlot,
    Lang,
} from "../../types";

const EMPTY_FORM: CreateAppointmentPayload = {
    fullName: "",
    email: "",
    phone: "",
    preferredDate: "",
    preferredTimeSlot: "Morning",
    reasonForVisit: "",
    referralSource: "",
    languagePreference: "es",
};

export default function AppointmentModal({ onClose }: AppointmentModalProps) {
    const { t } = useTranslation();
    const [form, setForm] = useState<CreateAppointmentPayload>(EMPTY_FORM);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<boolean>(false);

    const set =
        <K extends keyof CreateAppointmentPayload>(field: K) =>
            (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
                setForm((f) => ({ ...f, [field]: e.target.value as CreateAppointmentPayload[K] }));
            };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
        e.preventDefault();
        if (!form.fullName || !form.email || !form.preferredDate) {
            setError(t("modal.errorRequired"));
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await createAppointment(form);
            setSuccess(true);
        } catch {
            setError(t("modal.errorSubmit"));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
            <div className="modal-box">
                <div className="modal-box__header">
                    <h2 className="modal-box__title">{t("modal.title")}</h2>
                    <button className="modal-box__close" onClick={onClose} aria-label={t("modal.close")}>&#215;</button>
                </div>

                {success ? (
                    <div className="modal-box__success">{t("modal.successMessage")}</div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        {error && <p className="modal-box__error">{error}</p>}

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">{t("modal.fullName")} *</label>
                                <input className="form-input" value={form.fullName} onChange={set("fullName")} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">{t("modal.email")} *</label>
                                <input type="email" className="form-input" value={form.email} onChange={set("email")} />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">{t("modal.phone")}</label>
                                <PhoneInput
                                    country="uy"
                                    value={form.phone}
                                    onChange={(value: string) =>
                                        setForm(f => ({ ...f, phone: '+' + value }))
                                    }
                                    containerClass="phone-input-container"
                                    inputClass="phone-input-field"
                                    buttonClass="phone-input-button"
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">{t("modal.preferredDate")} *</label>
                                <input type="date" className="form-input" value={form.preferredDate} onChange={set("preferredDate")} />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">{t("modal.preferredTime")}</label>
                                <select className="form-select" value={form.preferredTimeSlot} onChange={set("preferredTimeSlot")}>
                                    {(["Morning", "Afternoon", "Evening"] as TimeSlot[]).map((s) => (
                                        <option key={s}>{s}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">{t("modal.language")}</label>
                                <select className="form-select" value={form.languagePreference} onChange={set("languagePreference")}>
                                    {([["es", "Espanol"], ["en", "English"], ["pt", "Portugues"]] as [Lang, string][]).map(([val, label]) => (
                                        <option key={val} value={val}>{label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">{t("modal.reasonForVisit")}</label>
                            <textarea className="form-textarea" rows={3} value={form.reasonForVisit} onChange={set("reasonForVisit")} />
                        </div>

                        <div className="modal-box__footer">
                            <button type="button" className="btn btn--outline" onClick={onClose}>{t("modal.cancel")}</button>
                            <button type="submit" className="btn btn--primary" disabled={loading}>
                                {loading ? t("modal.sending") : t("modal.sendRequest")}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}