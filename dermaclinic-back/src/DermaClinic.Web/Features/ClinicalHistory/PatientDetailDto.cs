using DermaClinic.Web.Domain.ClinicalHistoryAggregate;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed record MedicalRecordSummaryDto(
    int Id,
    string? PersonalPathologicalHistory,
    string? FamilyDermatologicalHistory,
    string? KnownAllergies,
    string? CurrentMedications,
    bool IsAtopic,
    bool HasPhotodermatosis,
    bool Smoker,
    bool ConsentSigned,
    DateOnly? ConsentDate,
    string? AdditionalNotes,
    int TotalVisits,
    DateOnly? LastVisitDate)
{
    public static MedicalRecordSummaryDto From(MedicalRecord r) => new(
        Id                          : r.Id,
        PersonalPathologicalHistory : r.PersonalPathologicalHistory,
        FamilyDermatologicalHistory : r.FamilyDermatologicalHistory,
        KnownAllergies              : r.KnownAllergies,
        CurrentMedications          : r.CurrentMedications,
        IsAtopic                    : r.IsAtopic,
        HasPhotodermatosis          : r.HasPhotodermatosis,
        Smoker                      : r.Smoker,
        ConsentSigned               : r.ConsentSigned,
        ConsentDate                 : r.ConsentDate,
        AdditionalNotes             : r.AdditionalNotes,
        TotalVisits                 : r.Visits.Count,
        LastVisitDate               : r.Visits.Any()
                                        ? r.Visits.Max(v => v.VisitDate)
                                        : null);
}

public sealed record PatientDetailDto(
    int Id,
    string PatientCode,
    string DocumentNumber,
    string DocumentType,
    string FullName,
    DateOnly DateOfBirth,
    int AgeYears,
    string BiologicalSex,
    string? Email,
    string? Phone,
    string? Address,
    string? Occupation,
    string? SkinPhototype,
    string? ReferredBy,
    DateTime CreatedAt,
    MedicalRecordSummaryDto? MedicalRecord)
{
    public static PatientDetailDto From(Patient p) => new(
        Id             : p.Id,
        PatientCode    : p.PatientCode,
        DocumentNumber : p.DocumentNumber,
        DocumentType   : p.DocumentType.ToString(),
        FullName       : p.FullName,
        DateOfBirth    : p.DateOfBirth,
        AgeYears       : CalculateAge(p.DateOfBirth),
        BiologicalSex  : p.BiologicalSex.ToString(),
        Email          : p.Email,
        Phone          : p.Phone,
        Address        : p.Address,
        Occupation     : p.Occupation,
        SkinPhototype  : p.SkinPhototype?.ToString(),
        ReferredBy     : p.ReferredBy,
        CreatedAt      : p.CreatedAt,
        MedicalRecord  : p.MedicalRecord is not null
                            ? MedicalRecordSummaryDto.From(p.MedicalRecord)
                            : null);

    private static int CalculateAge(DateOnly dob)
    {
        var today = DateOnly.FromDateTime(DateTime.Today);
        var age = today.Year - dob.Year;
        if (dob.AddYears(age) > today) age--;
        return age;
    }
}