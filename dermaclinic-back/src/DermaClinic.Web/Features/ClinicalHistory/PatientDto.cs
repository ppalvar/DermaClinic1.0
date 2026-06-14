using DermaClinic.Web.Domain.ClinicalHistoryAggregate;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed record PatientDto(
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
    bool HasMedicalRecord)
{
    public static PatientDto From(Patient p) => new(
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
        HasMedicalRecord : p.MedicalRecord is not null);

    private static int CalculateAge(DateOnly dob)
    {
        var today = DateOnly.FromDateTime(DateTime.Today);
        var age = today.Year - dob.Year;
        if (dob.AddYears(age) > today) age--;
        return age;
    }
}