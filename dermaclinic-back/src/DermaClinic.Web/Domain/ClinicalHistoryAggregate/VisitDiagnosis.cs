using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>A diagnosis linked to a specific visit.</summary>
public class VisitDiagnosis : EntityBase
{
    public int VisitId { get; private set; }
    public int DiagnosisCatalogId { get; private set; }

    public DiagnosisType DiagnosisType { get; private set; }
    public bool IsPrimary { get; private set; }

    [MaxLength(1000)]
    public string? Notes { get; private set; }

    public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;
    public int CreatedByUserId { get; private set; }

    public Visit Visit { get; private set; } = null!;
    public DiagnosisCatalog DiagnosisCatalog { get; private set; } = null!;

    private VisitDiagnosis() { }

    public static VisitDiagnosis Create(int visitId, int diagnosisCatalogId,
        DiagnosisType diagnosisType, bool isPrimary, int createdByUserId, string? notes = null)
    {
        return new VisitDiagnosis
        {
            VisitId             = visitId,
            DiagnosisCatalogId  = diagnosisCatalogId,
            DiagnosisType       = diagnosisType,
            IsPrimary           = isPrimary,
            CreatedByUserId     = createdByUserId,
            Notes               = notes?.Trim(),
            CreatedAt           = DateTime.UtcNow
        };
    }
}