import api from './api';
import type {
    Patient, PatientDetail, Visit,
    Medication, DiagnosisCatalogEntry,
    CreateVisitPayload,
} from '../types/clinical';

// â”€â”€ Patients â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const getPatients = (): Promise<Patient[]> =>
    api.get<Patient[]>('/clinical/patients').then(r => r.data);

export const getPatient = (id: number): Promise<PatientDetail> =>
    api.get<PatientDetail>(`/clinical/patients/${id}`).then(r => r.data);

// â”€â”€ Visits â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const getVisits = (medicalRecordId: number): Promise<Visit[]> =>
    api.get<Visit[]>(`/clinical/medical-records/${medicalRecordId}/visits`).then(r => r.data);

export const createVisit = (
    medicalRecordId: number,
    payload: CreateVisitPayload
): Promise<Visit> =>
    api.post<Visit>(`/clinical/medical-records/${medicalRecordId}/visits`, payload).then(r => r.data);

// â”€â”€ Catalogs â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
export const getMedications = (): Promise<Medication[]> =>
    api.get<Medication[]>('/clinical/medications').then(r => r.data);

export const getDiagnosisCatalog = (): Promise<DiagnosisCatalogEntry[]> =>
    api.get<DiagnosisCatalogEntry[]>('/clinical/diagnoses').then(r => r.data);