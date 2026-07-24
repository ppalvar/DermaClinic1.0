using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>
/// A single clinical consultation. Every clinical event anchors to a Visit.
/// Once IsLocked = true the record is immutable (Ley 18.335).
/// </summary>
public class Visit : EntityBase, IAggregateRoot
{
    public int MedicalRecordId { get; private set; }

    public DateOnly VisitDate { get; private set; }
    public VisitType VisitType { get; private set; }

    [Required, MaxLength(1000)]
    public string ChiefComplaint { get; private set; } = string.Empty;

    [MaxLength(500)]
    public string? SymptomDuration { get; private set; }

    [MaxLength(2000)]
    public string? EvolutionNotes { get; private set; }

    [MaxLength(2000)]
    public string? GeneralExamination { get; private set; }

    [MaxLength(2000)]
    public string? DermoscopicFindings { get; private set; }

    [MaxLength(3000)]
    public string? AssessmentAndPlan { get; private set; }

    public int AttendingDoctorId { get; private set; }

    public DateOnly? NextConsultationDate { get; private set; }
    public bool IsLocked { get; private set; }
    public DateTime? LockedAt { get; private set; }
    public int? LockedByUserId { get; private set; }

    public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; private set; }
    public int CreatedByUserId { get; private set; }

    // Navigation
    public MedicalRecord MedicalRecord { get; private set; } = null!;
    public ICollection<ExaminationFinding> Findings { get; private set; } = new List<ExaminationFinding>();
    public ICollection<VisitDiagnosis> Diagnoses { get; private set; } = new List<VisitDiagnosis>();
    public ICollection<Treatment> Treatments { get; private set; } = new List<Treatment>();
    public ICollection<ComplementaryStudy> Studies { get; private set; } = new List<ComplementaryStudy>();

    private Visit() { }

    public static Visit Create(int medicalRecordId, DateOnly visitDate, VisitType visitType,
        string chiefComplaint, int attendingDoctorId, int createdByUserId,
        string? symptomDuration = null, string? evolutionNotes = null,
        string? generalExamination = null, string? dermoscopicFindings = null,
        string? assessmentAndPlan = null,
        DateOnly? nextConsultationDate = null)
    {
        return new Visit
        {
            MedicalRecordId    = medicalRecordId,
            VisitDate          = visitDate,
            VisitType          = visitType,
            ChiefComplaint     = chiefComplaint.Trim(),
            AttendingDoctorId  = attendingDoctorId,
            CreatedByUserId    = createdByUserId,
            SymptomDuration    = symptomDuration?.Trim(),
            EvolutionNotes     = evolutionNotes?.Trim(),
            GeneralExamination = generalExamination?.Trim(),
            DermoscopicFindings = dermoscopicFindings?.Trim(),
            AssessmentAndPlan  = assessmentAndPlan?.Trim(),
            NextConsultationDate = nextConsultationDate,
            IsLocked           = false,
            CreatedAt          = DateTime.UtcNow
        };
    }
}