// -----------------------------------------------------------------------
// Clinical History types
// -----------------------------------------------------------------------

export type DocumentType = 'CI' | 'Passport' | 'ForeignDNI' | 'Other';
export type BiologicalSex = 'Male' | 'Female' | 'Other';
export type SkinPhototype = 'TypeI' | 'TypeII' | 'TypeIII' | 'TypeIV' | 'TypeV' | 'TypeVI';
export type VisitType = 'FirstConsultation' | 'FollowUp' | 'Procedure' | 'Emergency';
export type DiagnosisType = 'Presumptive' | 'Confirmed';
export type DiagnosisCategory =
    | 'Inflammatory' | 'Infectious' | 'Autoimmune' | 'Oncological'
    | 'Aesthetic' | 'Metabolic' | 'Genetic' | 'Occupational' | 'Other';
export type BodyZone =
    | 'Face' | 'Scalp' | 'Neck' | 'Chest' | 'Back' | 'Abdomen'
    | 'UpperLimbs' | 'LowerLimbs' | 'PalmsSoles' | 'Nails'
    | 'Mucosa' | 'Genitalia' | 'Generalised' | 'Other';
export type PrimaryLesionType =
    | 'Macule' | 'Patch' | 'Papule' | 'Plaque' | 'Nodule' | 'Tumor'
    | 'Vesicle' | 'Bulla' | 'Pustule' | 'Wheal' | 'Cyst' | 'None';
export type SecondaryLesionType =
    | 'Scale' | 'Crust' | 'Erosion' | 'Excoriation' | 'Ulcer'
    | 'Fissure' | 'Lichenification' | 'Scar' | 'Keloid' | 'Atrophy' | 'Pigmentation' | 'None';
export type LesionDistribution =
    | 'Localised' | 'Disseminated' | 'Symmetric' | 'Asymmetric'
    | 'Dermatomal' | 'Linear' | 'Annular' | 'Follicular' | 'Generalised';
export type MedicationForm =
    | 'Cream' | 'Ointment' | 'Lotion' | 'Gel' | 'Solution' | 'Foam'
    | 'Shampoo' | 'Tablet' | 'Capsule' | 'Injection' | 'Patch'
    | 'Drops' | 'Powder' | 'Spray' | 'Syrup' | 'Other';
export type TreatmentRoute = 'Topical' | 'Oral' | 'Injectable' | 'Intralesional' | 'Other';
export type StudyType = 'Biopsy' | 'LabTest' | 'Culture' | 'Dermoscopy' | 'ImageFile' | 'PatchTest' | 'WoodLamp' | 'Other';

//  Patient 
export interface Patient {
    id: number;
    patientCode: string;
    documentNumber: string;
    documentType: DocumentType;
    fullName: string;
    dateOfBirth: string;       // ISO date "YYYY-MM-DD"
    ageYears: number;
    biologicalSex: BiologicalSex;
    email: string | null;
    phone: string | null;
    address: string | null;
    occupation: string | null;
    skinPhototype: SkinPhototype | null;
    referredBy: string | null;
    createdAt: string;
    hasMedicalRecord: boolean;
}

export interface MedicalRecordSummary {
    id: number;
    personalPathologicalHistory: string | null;
    familyDermatologicalHistory: string | null;
    knownAllergies: string | null;
    currentMedications: string | null;
    isAtopic: boolean;
    hasPhotodermatosis: boolean;
    smoker: boolean;
    consentSigned: boolean;
    consentDate: string | null;
    additionalNotes: string | null;
    totalVisits: number;
    lastVisitDate: string | null;
}

export interface PatientDetail extends Patient {
    medicalRecord: MedicalRecordSummary | null;
}

//  Visit 
export interface ExaminationFinding {
    id: number;
    bodyZone: BodyZone;
    primaryLesion: PrimaryLesionType;
    secondaryLesion: SecondaryLesionType;
    color: string | null;
    size: string | null;
    distribution: LesionDistribution;
    morphology: string | null;
    surface: string | null;
    isPruriginous: boolean;
    isPainful: boolean;
    notes: string | null;
}

export interface VisitDiagnosis {
    id: number;
    diagnosisCatalogId: number;
    diagnosisName: string;
    icdCode: string | null;
    diagnosisType: DiagnosisType;
    isPrimary: boolean;
    notes: string | null;
}

export interface TreatmentEntry {
    id: number;
    medicationId: number | null;
    medicationName: string | null;
    freeTextMedication: string | null;
    dose: string;
    frequency: string;
    durationDays: number | null;
    route: TreatmentRoute;
    instructions: string | null;
    startDate: string | null;
    endDate: string | null;
}

export interface ComplementaryStudy {
    id: number;
    studyType: StudyType;
    name: string;
    orderedDate: string | null;
    resultDate: string | null;
    result: string | null;
    attachmentUrls: string[];
    isAbnormal: boolean;
    notes: string | null;
}

export interface Visit {
    id: number;
    medicalRecordId: number;
    visitDate: string;
    visitType: VisitType;
    chiefComplaint: string;
    symptomDuration: string | null;
    evolutionNotes: string | null;
    generalExamination: string | null;
    dermoscopicFindings: string | null;
    assessmentAndPlan: string | null;
    attendingDoctorId: number;
    attendingDoctorName: string;
    isLocked: boolean;
    lockedAt: string | null;
    createdAt: string;
    nextConsultationDate: string | null;
    findings: ExaminationFinding[];
    diagnoses: VisitDiagnosis[];
    treatments: TreatmentEntry[];
    studies: ComplementaryStudy[];
}

//  Medication / Diagnosis catalog 
export interface MedicationIngredient {
    id: number;
    activeSubstance: string;
    concentration: string | null;
    notes: string | null;
}

export interface Medication {
    id: number;
    genericName: string;
    commercialName: string | null;
    form: MedicationForm;
    defaultConcentration: string | null;
    isCompound: boolean;
    notes: string | null;
    ingredients: MedicationIngredient[];
}

export interface DiagnosisCatalogEntry {
    id: number;
    name: string;
    icdCode: string | null;
    category: DiagnosisCategory;
    description: string | null;
}

//  Create Visit Payload 
export interface CreateVisitPayload {
    medicalRecordId: number;
    visitDate: string;
    visitType: VisitType;
    chiefComplaint: string;
    symptomDuration?: string;
    evolutionNotes?: string;
    generalExamination?: string;
    dermoscopicFindings?: string;
    assessmentAndPlan?: string;
    findings: CreateFindingPayload[];
    diagnoses: CreateDiagnosisPayload[];
    treatments: CreateTreatmentPayload[];
    studies: CreateStudyPayload[];
}

export interface CreateFindingPayload {
    bodyZone: BodyZone;
    primaryLesion: PrimaryLesionType;
    secondaryLesion: SecondaryLesionType;
    distribution: LesionDistribution;
    color?: string;
    size?: string;
    morphology?: string;
    surface?: string;
    isPruriginous: boolean;
    isPainful: boolean;
    notes?: string;
}

export interface CreateDiagnosisPayload {
    diagnosisCatalogId: number;
    diagnosisType: DiagnosisType;
    isPrimary: boolean;
    notes?: string;
}

export interface CreateTreatmentPayload {
    medicationId?: number;
    freeTextMedication?: string;
    dose: string;
    frequency: string;
    durationDays?: number;
    route: TreatmentRoute;
    instructions?: string;
    startDate?: string;
    endDate?: string;
}

export interface CreateStudyPayload {
    studyType: StudyType;
    name: string;
    orderedDate?: string;
    notes?: string;
}
// ---------------------------------------------------------------------------
// Image upload payload
// ---------------------------------------------------------------------------
export interface UploadStudyImagePayload {
    studyId: number;
    base64Data: string;
    fileName: string;
    contentType: string;
}

// ---------------------------------------------------------------------------
// Create/Edit Patient payloads
// ---------------------------------------------------------------------------
export interface CreatePatientPayload {
    documentNumber: string;
    documentType: DocumentType;
    fullName: string;
    dateOfBirth: string;
    biologicalSex: BiologicalSex;
    email?: string;
    phone?: string;
    address?: string;
    occupation?: string;
    skinPhototype?: SkinPhototype;
    referredBy?: string;
    createMedicalRecord?: boolean;
    personalPathologicalHistory?: string;
    familyDermatologicalHistory?: string;
    knownAllergies?: string;
    currentMedications?: string;
    isAtopic?: boolean;
    hasPhotodermatosis?: boolean;
    smoker?: boolean;
    consentSigned?: boolean;
    consentDate?: string;
    additionalNotes?: string;
}

export interface UpdatePatientPayload {
    fullName: string;
    email?: string;
    phone?: string;
    address?: string;
    occupation?: string;
    skinPhototype?: SkinPhototype;
    referredBy?: string;
    personalPathologicalHistory?: string;
    familyDermatologicalHistory?: string;
    knownAllergies?: string;
    currentMedications?: string;
    isAtopic?: boolean;
    hasPhotodermatosis?: boolean;
    smoker?: boolean;
    consentSigned?: boolean;
    consentDate?: string;
    additionalNotes?: string;
}

export interface CreateMedicalRecordPayload {
    patientId: number;
    personalPathologicalHistory?: string;
    familyDermatologicalHistory?: string;
    knownAllergies?: string;
    currentMedications?: string;
    isAtopic?: boolean;
    hasPhotodermatosis?: boolean;
    smoker?: boolean;
    consentSigned?: boolean;
    consentDate?: string;
    additionalNotes?: string;
}