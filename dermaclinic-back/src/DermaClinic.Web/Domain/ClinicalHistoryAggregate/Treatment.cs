using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>A treatment or prescription given at a specific visit.</summary>
public class Treatment : EntityBase
{
    public int VisitId { get; private set; }

    public int? MedicationId { get; private set; }

    [MaxLength(300)]
    public string? FreeTextMedication { get; private set; }

    [Required, MaxLength(200)]
    public string Dose { get; private set; } = string.Empty;

    [Required, MaxLength(200)]
    public string Frequency { get; private set; } = string.Empty;

    public int? DurationDays { get; private set; }

    public TreatmentRoute Route { get; private set; }

    [MaxLength(1000)]
    public string? Instructions { get; private set; }

    public DateOnly? StartDate { get; private set; }
    public DateOnly? EndDate { get; private set; }

    public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;
    public int CreatedByUserId { get; private set; }

    public Visit Visit { get; private set; } = null!;
    public Medication? Medication { get; private set; }

    private Treatment() { }

    public static Treatment Create(int visitId, int createdByUserId,
        string dose, string frequency, TreatmentRoute route,
        int? medicationId = null, string? freeTextMedication = null,
        int? durationDays = null, string? instructions = null,
        DateOnly? startDate = null, DateOnly? endDate = null)
    {
        return new Treatment
        {
            VisitId             = visitId,
            MedicationId        = medicationId,
            FreeTextMedication  = freeTextMedication?.Trim(),
            Dose                = dose.Trim(),
            Frequency           = frequency.Trim(),
            DurationDays        = durationDays,
            Route               = route,
            Instructions        = instructions?.Trim(),
            StartDate           = startDate,
            EndDate             = endDate,
            CreatedByUserId     = createdByUserId,
            CreatedAt           = DateTime.UtcNow
        };
    }
}