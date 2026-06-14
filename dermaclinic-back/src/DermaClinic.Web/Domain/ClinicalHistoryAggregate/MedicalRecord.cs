using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>Permanent medical background for a patient. Created once on first visit.</summary>
public class MedicalRecord : EntityBase, IAggregateRoot
{
    public int PatientId { get; private set; }

    [MaxLength(2000)]
    public string? PersonalPathologicalHistory { get; private set; }

    [MaxLength(2000)]
    public string? FamilyDermatologicalHistory { get; private set; }

    [MaxLength(1000)]
    public string? KnownAllergies { get; private set; }

    [MaxLength(1000)]
    public string? CurrentMedications { get; private set; }

    public bool IsAtopic { get; private set; }
    public bool HasPhotodermatosis { get; private set; }
    public bool Smoker { get; private set; }

    public bool ConsentSigned { get; private set; }
    public DateOnly? ConsentDate { get; private set; }

    [MaxLength(500)]
    public string? AdditionalNotes { get; private set; }

    public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;
    public DateTime? UpdatedAt { get; private set; }
    public int? EditedByUserId { get; private set; }

    // Navigation
    public Patient Patient { get; private set; } = null!;
    public ICollection<Visit> Visits { get; private set; } = new List<Visit>();

    private MedicalRecord() { }

    public static MedicalRecord Create(int patientId,
        string? personalHistory = null, string? familyHistory = null,
        string? knownAllergies = null, string? currentMedications = null,
        bool isAtopic = false, bool hasPhotodermatosis = false, bool smoker = false,
        bool consentSigned = false, DateOnly? consentDate = null,
        string? additionalNotes = null)
    {
        return new MedicalRecord
        {
            PatientId                  = patientId,
            PersonalPathologicalHistory = personalHistory?.Trim(),
            FamilyDermatologicalHistory = familyHistory?.Trim(),
            KnownAllergies             = knownAllergies?.Trim(),
            CurrentMedications         = currentMedications?.Trim(),
            IsAtopic                   = isAtopic,
            HasPhotodermatosis         = hasPhotodermatosis,
            Smoker                     = smoker,
            ConsentSigned              = consentSigned,
            ConsentDate                = consentDate,
            AdditionalNotes            = additionalNotes?.Trim(),
            CreatedAt                  = DateTime.UtcNow
        };
    }

    public void Update(
        string? personalHistory, string? familyHistory, string? knownAllergies,
        string? currentMedications, bool isAtopic, bool hasPhotodermatosis, bool smoker,
        bool consentSigned, DateOnly? consentDate, string? additionalNotes,
        int? editedByUserId = null)
    {
        PersonalPathologicalHistory = personalHistory?.Trim();
        FamilyDermatologicalHistory = familyHistory?.Trim();
        KnownAllergies              = knownAllergies?.Trim();
        CurrentMedications          = currentMedications?.Trim();
        IsAtopic                    = isAtopic;
        HasPhotodermatosis          = hasPhotodermatosis;
        Smoker                      = smoker;
        ConsentSigned               = consentSigned;
        ConsentDate                 = consentDate;
        AdditionalNotes             = additionalNotes?.Trim();
        UpdatedAt                   = DateTime.UtcNow;
        EditedByUserId              = null;
    }
}