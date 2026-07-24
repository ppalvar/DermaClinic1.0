using DermaClinic.Web.Domain.ClinicalHistoryAggregate;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed class CreateVisitRequest
{
    public int MedicalRecordId { get; init; }
    public DateOnly VisitDate { get; init; }
    public VisitType VisitType { get; init; }
    public string ChiefComplaint { get; init; } = string.Empty;
    public string? SymptomDuration { get; init; }
    public string? EvolutionNotes { get; init; }
    public string? GeneralExamination { get; init; }
    public string? DermoscopicFindings { get; init; }
    public string? AssessmentAndPlan { get; init; }
    public DateOnly? NextConsultationDate { get; init; }

    public List<CreateFindingRequest> Findings { get; init; } = new();
    public List<CreateDiagnosisRequest> Diagnoses { get; init; } = new();
    public List<CreateTreatmentRequest> Treatments { get; init; } = new();
    public List<CreateStudyRequest> Studies { get; init; } = new();
}

public sealed class CreateFindingRequest
{
    public BodyZone BodyZone { get; init; }
    public PrimaryLesionType PrimaryLesion { get; init; }
    public SecondaryLesionType SecondaryLesion { get; init; }
    public LesionDistribution Distribution { get; init; }
    public string? Color { get; init; }
    public string? Size { get; init; }
    public string? Morphology { get; init; }
    public string? Surface { get; init; }
    public bool IsPruriginous { get; init; }
    public bool IsPainful { get; init; }
    public string? Notes { get; init; }
}

public sealed class CreateDiagnosisRequest
{
    public int DiagnosisCatalogId { get; init; }
    public DiagnosisType DiagnosisType { get; init; }
    public bool IsPrimary { get; init; }
    public string? Notes { get; init; }
}

public sealed class CreateTreatmentRequest
{
    public int? MedicationId { get; init; }
    public string? FreeTextMedication { get; init; }
    public string Dose { get; init; } = string.Empty;
    public string Frequency { get; init; } = string.Empty;
    public int? DurationDays { get; init; }
    public TreatmentRoute Route { get; init; }
    public string? Instructions { get; init; }
    public DateOnly? StartDate { get; init; }
    public DateOnly? EndDate { get; init; }
}

public sealed class CreateStudyRequest
{
    public StudyType StudyType { get; init; }
    public string Name { get; init; } = string.Empty;
    public DateOnly? OrderedDate { get; init; }
    public string? Notes { get; init; }
}