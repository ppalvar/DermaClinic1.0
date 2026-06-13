using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>Demographic data for a person receiving care. One patient â†’ one MedicalRecord.</summary>
public class Patient : EntityBase, IAggregateRoot
{
    [Required, MaxLength(20)]
    public string DocumentNumber { get; private set; } = string.Empty;

    public DocumentType DocumentType { get; private set; }

    [Required, MaxLength(200)]
    public string FullName { get; private set; } = string.Empty;

    public DateOnly DateOfBirth { get; private set; }
    public BiologicalSex BiologicalSex { get; private set; }

    [MaxLength(254)]
    public string? Email { get; private set; }

    [MaxLength(50)]
    public string? Phone { get; private set; }

    [MaxLength(300)]
    public string? Address { get; private set; }

    [MaxLength(100)]
    public string? Occupation { get; private set; }

    public SkinPhototype? SkinPhototype { get; private set; }

    [MaxLength(300)]
    public string? ReferredBy { get; private set; }

    public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; private set; }

    // Navigation
    public MedicalRecord? MedicalRecord { get; private set; }

    private Patient() { }

    public static Patient Create(
        string documentNumber, DocumentType documentType,
        string fullName, DateOnly dateOfBirth, BiologicalSex biologicalSex,
        string? email = null, string? phone = null, string? address = null,
        string? occupation = null, SkinPhototype? skinPhototype = null,
        string? referredBy = null)
    {
        return new Patient
        {
            DocumentNumber = documentNumber.Trim(),
            DocumentType   = documentType,
            FullName       = fullName.Trim(),
            DateOfBirth    = dateOfBirth,
            BiologicalSex  = biologicalSex,
            Email          = email?.Trim().ToLowerInvariant(),
            Phone          = phone?.Trim(),
            Address        = address?.Trim(),
            Occupation     = occupation?.Trim(),
            SkinPhototype  = skinPhototype,
            ReferredBy     = referredBy?.Trim(),
            CreatedAt      = DateTime.UtcNow
        };
    }

    public void Update(
        string fullName, string? email, string? phone, string? address,
        string? occupation, SkinPhototype? skinPhototype, string? referredBy)
    {
        FullName      = fullName.Trim();
        Email         = email?.Trim().ToLowerInvariant();
        Phone         = phone?.Trim();
        Address       = address?.Trim();
        Occupation    = occupation?.Trim();
        SkinPhototype = skinPhototype;
        ReferredBy    = referredBy?.Trim();
        UpdatedAt     = DateTime.UtcNow;
    }
}