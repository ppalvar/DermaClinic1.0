import api from './api';
import type {
    Patient, PatientDetail, Visit,
    Medication, DiagnosisCatalogEntry,
    CreateVisitPayload,
} from '../types/clinical';

//  Patients 
export const getPatients = (): Promise<Patient[]> =>
    api.get<Patient[]>('/clinical/patients').then(r => r.data);

export const getPatient = (id: number): Promise<PatientDetail> =>
    api.get<PatientDetail>(`/clinical/patients/${id}`).then(r => r.data);

//  Visits 
export const getVisits = (medicalRecordId: number): Promise<Visit[]> =>
    api.get<Visit[]>(`/clinical/medical-records/${medicalRecordId}/visits`).then(r => r.data);

export const createVisit = (
    medicalRecordId: number,
    payload: CreateVisitPayload
): Promise<Visit> =>
    api.post<Visit>(`/clinical/medical-records/${medicalRecordId}/visits`, payload).then(r => r.data);

//  Catalogs 
export const getMedications = (): Promise<Medication[]> =>
    api.get<Medication[]>('/clinical/medications').then(r => r.data);

export const getDiagnosisCatalog = (): Promise<DiagnosisCatalogEntry[]> =>
    api.get<DiagnosisCatalogEntry[]>('/clinical/diagnoses').then(r => r.data);

// Patients CRUD
export const createPatient = (payload: import('../types/clinical').CreatePatientPayload): Promise<import('../types/clinical').PatientDetail> =>
    api.post<import('../types/clinical').PatientDetail>('/clinical/patients', payload).then(r => r.data);

export const updatePatient = (id: number, payload: import('../types/clinical').UpdatePatientPayload): Promise<import('../types/clinical').PatientDetail> =>
    api.put<import('../types/clinical').PatientDetail>(`/clinical/patients/${id}`, payload).then(r => r.data);

export const createMedicalRecord = (patientId: number, payload: import('../types/clinical').CreateMedicalRecordPayload): Promise<import('../types/clinical').PatientDetail> =>
    api.post<import('../types/clinical').PatientDetail>(`/clinical/patients/${patientId}/medical-record`, payload).then(r => r.data);

// Image upload
export const uploadStudyImage = (studyId: number, base64Data: string, fileName: string, contentType: string): Promise<{ studyId: number; attachmentUrls: string[] }> =>
    api.post(`/clinical/studies/${studyId}/image`, { studyId, base64Data, fileName, contentType }).then(r => r.data);

// PDF export (public endpoint - no auth needed)
export const exportClinicalHistoryPdf = (
    patientCode: string,
    lang: string = 'es'
): Promise<Blob> => {
    const BASE_URL: string = (import.meta.env.VITE_API_URL as string) ?? 'http://localhost:57379/';
    const url = `${BASE_URL}clinical/patients/${encodeURIComponent(patientCode)}/history/pdf?lang=${encodeURIComponent(lang)}`;
    return fetch(url)
        .then((res) => {
            if (!res.ok) throw new Error(`PDF export failed: ${res.status}`);
            return res.blob();
        });
};