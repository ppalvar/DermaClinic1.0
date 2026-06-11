import api from './api';
import type {
  Appointment,
  CreateAppointmentPayload,
  UpdateAppointmentPayload,
} from '../types';

export const getAppointments = (): Promise<Appointment[]> =>
  api.get<Appointment[]>('/appointments').then((r) => r.data);

export const createAppointment = (
  payload: CreateAppointmentPayload
): Promise<Appointment> =>
  api.post<Appointment>('/appointments', payload).then((r) => r.data);

export const updateAppointment = (
  id: number,
  payload: UpdateAppointmentPayload
): Promise<Appointment> =>
  api.patch<Appointment>(`/appointments/${id}`, payload).then((r) => r.data);

export const deleteAppointment = (id: number): Promise<void> =>
  api.delete(`/appointments/${id}`).then(() => undefined);