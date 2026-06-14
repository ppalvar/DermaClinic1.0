using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>Demographic data for a person receiving care. One patient -> one MedicalRecord.</summary>
public class Patient : EntityBase, IAggregateRoot
{
    /// <summary>Auto-generated unique legal code. Format: PAC-XXXXXX (6 uppercase alphanumeric chars). Never editable.</summary>
    [Required, MaxLength(12)]
    public string PatientCode { get; private set; } = string.Empty;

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
    public int? EditedByUserId { get; private set; }

    // Navigation
    public MedicalRecord? MedicalRecord { get; private set; }

    private Patient() { }

    private static string GeneratePatientCode()
    {
        const string chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
        var rng = System.Security.Cryptography.RandomNumberGenerator.Create();
        var bytes = new byte[6];
        rng.GetBytes(bytes);
        var code = new string(bytes.Select(b => chars[b % chars.Length]).ToArray());
        return $"PAC-{code}";
    }

    public static Patient Create(
        string documentNumber, DocumentType documentType,
        string fullName, DateOnly dateOfBirth, BiologicalSex biologicalSex,
        string? email = null, string? phone = null, string? address = null,
        string? occupation = null, SkinPhototype? skinPhototype = null,
        string? referredBy = null)
    {
        return new Patient
        {
            PatientCode    = GeneratePatientCode(),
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
        string? occupation, SkinPhototype? skinPhototype, string? referredBy,
        int? editedByUserId = null)
    {
        FullName      = fullName.Trim();
        Email         = email?.Trim().ToLowerInvariant();
        Phone         = phone?.Trim();
        Address       = address?.Trim();
        Occupation    = occupation?.Trim();
        SkinPhototype = skinPhototype;
        ReferredBy    = referredBy?.Trim();
        EditedByUserId = editedByUserId;
        UpdatedAt     = DateTime.UtcNow;
    }
}