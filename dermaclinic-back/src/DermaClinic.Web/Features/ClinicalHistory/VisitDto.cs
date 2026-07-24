using DermaClinic.Web.Domain.ClinicalHistoryAggregate;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed record ExaminationFindingDto(
    int Id, string BodyZone, string PrimaryLesion, string SecondaryLesion,
    string? Color, string? Size, string Distribution,
    string? Morphology, string? Surface, bool IsPruriginous, bool IsPainful, string? Notes);

public sealed record VisitDiagnosisDto(
    int Id, int DiagnosisCatalogId, string DiagnosisName, string? IcdCode,
    string DiagnosisType, bool IsPrimary, string? Notes);

public sealed record TreatmentDto(
    int Id, int? MedicationId, string? MedicationName, string? FreeTextMedication,
    string Dose, string Frequency, int? DurationDays, string Route,
    string? Instructions, DateOnly? StartDate, DateOnly? EndDate);

public sealed record ComplementaryStudyDto(
    int Id, string StudyType, string Name,
    DateOnly? OrderedDate, DateOnly? ResultDate,
    string? Result, List<string> AttachmentUrls, bool IsAbnormal, string? Notes);

public sealed record VisitDto(
    int Id,
    int MedicalRecordId,
    DateOnly VisitDate,
    string VisitType,
    string ChiefComplaint,
    string? SymptomDuration,
    string? EvolutionNotes,
    string? GeneralExamination,
    string? DermoscopicFindings,
    string? AssessmentAndPlan,
    int AttendingDoctorId,
    string AttendingDoctorName,
    bool IsLocked,
    DateTime? LockedAt,
    DateTime CreatedAt,
    DateOnly? NextConsultationDate,
    List<ExaminationFindingDto> Findings,
    List<VisitDiagnosisDto> Diagnoses,
    List<TreatmentDto> Treatments,
    List<ComplementaryStudyDto> Studies)
{
    public static VisitDto From(Visit v, string doctorName) => new(
        Id                 : v.Id,
        MedicalRecordId    : v.MedicalRecordId,
        VisitDate          : v.VisitDate,
        VisitType          : v.VisitType.ToString(),
        ChiefComplaint     : v.ChiefComplaint,
        SymptomDuration    : v.SymptomDuration,
        EvolutionNotes     : v.EvolutionNotes,
        GeneralExamination : v.GeneralExamination,
        DermoscopicFindings: v.DermoscopicFindings,
        AssessmentAndPlan  : v.AssessmentAndPlan,
        AttendingDoctorId  : v.AttendingDoctorId,
        AttendingDoctorName: doctorName,
        IsLocked           : v.IsLocked,
        LockedAt           : v.LockedAt,
        CreatedAt          : v.CreatedAt,
        NextConsultationDate: v.NextConsultationDate,
        Findings           : v.Findings.Select(f => new ExaminationFindingDto(
            f.Id, f.BodyZone.ToString(), f.PrimaryLesion.ToString(),
            f.SecondaryLesion.ToString(), f.Color, f.Size,
            f.Distribution.ToString(), f.Morphology, f.Surface,
            f.IsPruriginous, f.IsPainful, f.Notes)).ToList(),
        Diagnoses          : v.Diagnoses.Select(d => new VisitDiagnosisDto(
            d.Id, d.DiagnosisCatalogId, d.DiagnosisCatalog.Name, d.DiagnosisCatalog.IcdCode,
            d.DiagnosisType.ToString(), d.IsPrimary, d.Notes)).ToList(),
        Treatments         : v.Treatments.Select(t => new TreatmentDto(
            t.Id, t.MedicationId, t.Medication?.GenericName, t.FreeTextMedication,
            t.Dose, t.Frequency, t.DurationDays, t.Route.ToString(),
            t.Instructions, t.StartDate, t.EndDate)).ToList(),
        Studies            : v.Studies.Select(s => new ComplementaryStudyDto(
            s.Id, s.StudyType.ToString(), s.Name, s.OrderedDate, s.ResultDate,
            s.Result, s.AttachmentUrls, s.IsAbnormal, s.Notes)).ToList());
}