import { useState } from 'react';
import { createAppointment } from '../../services/appointmentService';
import type {
    AppointmentModalProps,
    CreateAppointmentPayload,
    TimeSlot,
    Lang,
} from '../../types';

const EMPTY_FORM: CreateAppointmentPayload = {
    fullName: '',
    email: '',
    phone: '',
    preferredDate: '',
    preferredTimeSlot: 'Morning',
    reasonForVisit: '',
    referralSource: '',
    languagePreference: 'es',
};

export default function AppointmentModal({ onClose }: AppointmentModalProps) {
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
            setError('Please fill in all required fields.');
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await createAppointment(form);
            setSuccess(true);
        } catch {
            setError('Could not submit your request. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
            <div className="modal-box">
                <div className="modal-box__header">
                    <h2 className="modal-box__title">Book an Appointment</h2>
                    <button className="modal-box__close" onClick={onClose} aria-label="Close">×</button>
                </div>

                {success ? (
                    <div className="modal-box__success">
                        Your request has been submitted. We'll contact you shortly!
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        {error && <p className="modal-box__error">{error}</p>}

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Full Name *</label>
                                <input className="form-input" value={form.fullName} onChange={set('fullName')} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Email *</label>
                                <input type="email" className="form-input" value={form.email} onChange={set('email')} />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Phone</label>
                                <input className="form-input" value={form.phone} onChange={set('phone')} />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Preferred Date *</label>
                                <input type="date" className="form-input" value={form.preferredDate} onChange={set('preferredDate')} />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label className="form-label">Preferred Time</label>
                                <select className="form-select" value={form.preferredTimeSlot} onChange={set('preferredTimeSlot')}>
                                    {(['Morning', 'Afternoon', 'Evening'] as TimeSlot[]).map((s) => (
                                        <option key={s}>{s}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="form-group">
                                <label className="form-label">Language</label>
                                <select className="form-select" value={form.languagePreference} onChange={set('languagePreference')}>
                                    {([['es', 'Español'], ['en', 'English'], ['pt', 'Português']] as [Lang, string][]).map(([val, label]) => (
                                        <option key={val} value={val}>{label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="form-label">Reason for Visit</label>
                            <textarea className="form-textarea" rows={3} value={form.reasonForVisit} onChange={set('reasonForVisit')} />
                        </div>

                        <div className="modal-box__footer">
                            <button type="button" className="btn btn--outline" onClick={onClose}>Cancel</button>
                            <button type="submit" className="btn btn--primary" disabled={loading}>
                                {loading ? 'Sending…' : 'Send Request'}
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}