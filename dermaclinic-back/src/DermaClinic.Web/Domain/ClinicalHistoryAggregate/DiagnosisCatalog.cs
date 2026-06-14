using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>Shared catalog of diagnoses with CIE-10 codes. Pre-loaded with common dermatology diagnoses.</summary>
public class DiagnosisCatalog : EntityBase, IAggregateRoot
{
    [Required, MaxLength(300)]
    public string Name { get; private set; } = string.Empty;

    [MaxLength(10)]
    public string? IcdCode { get; private set; }

    public DiagnosisCategory Category { get; private set; }

    [MaxLength(500)]
    public string? Description { get; private set; }

    public bool IsActive { get; private set; } = true;

    private DiagnosisCatalog() { }

    public static DiagnosisCatalog Create(string name, DiagnosisCategory category,
        string? icdCode = null, string? description = null)
    {
        return new DiagnosisCatalog
        {
            Name        = name.Trim(),
            IcdCode     = icdCode?.Trim(),
            Category    = category,
            Description = description?.Trim(),
            IsActive    = true
        };
    }

    public void Update(string name, DiagnosisCategory category, string? icdCode, string? description, bool isActive)
    {
        Name        = name.Trim();
        Category    = category;
        IcdCode     = icdCode?.Trim();
        Description = description?.Trim();
        IsActive    = isActive;
    }
}