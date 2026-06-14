using System.Security.Claims;
using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed class CreatePatientRequest
{
    public string DocumentNumber { get; init; } = string.Empty;
    public DocumentType DocumentType { get; init; }
    public string FullName { get; init; } = string.Empty;
    public DateOnly DateOfBirth { get; init; }
    public BiologicalSex BiologicalSex { get; init; }
    public string? Email { get; init; }
    public string? Phone { get; init; }
    public string? Address { get; init; }
    public string? Occupation { get; init; }
    public SkinPhototype? SkinPhototype { get; init; }
    public string? ReferredBy { get; init; }

    // Optional initial medical record
    public bool CreateMedicalRecord { get; init; } = false;
    public string? PersonalPathologicalHistory { get; init; }
    public string? FamilyDermatologicalHistory { get; init; }
    public string? KnownAllergies { get; init; }
    public string? CurrentMedications { get; init; }
    public bool IsAtopic { get; init; }
    public bool HasPhotodermatosis { get; init; }
    public bool Smoker { get; init; }
    public bool ConsentSigned { get; init; }
    public DateOnly? ConsentDate { get; init; }
    public string? AdditionalNotes { get; init; }
}

/// <summary>POST /clinical/patients - create a new patient (and optionally start their clinical history).</summary>
public sealed class CreatePatientEndpoint(AppDbContext db)
    : Endpoint<CreatePatientRequest, Results<Created<PatientDetailDto>, Conflict, ValidationProblem>>
{
    public override void Configure()
    {
        Post("/clinical/patients");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "Create a new patient and optionally start their clinical history"; });
    }

    public override async Task<Results<Created<PatientDetailDto>, Conflict, ValidationProblem>>
        ExecuteAsync(CreatePatientRequest req, CancellationToken ct)
    {
        // Check duplicate document
        var exists = await db.Set<Patient>()
            .AnyAsync(p => p.DocumentNumber == req.DocumentNumber && p.DocumentType == req.DocumentType, ct);
        if (exists) return TypedResults.Conflict();

        var patient = Patient.Create(
            req.DocumentNumber, req.DocumentType, req.FullName,
            req.DateOfBirth, req.BiologicalSex,
            req.Email, req.Phone, req.Address,
            req.Occupation, req.SkinPhototype, req.ReferredBy);

        db.Set<Patient>().Add(patient);
        await db.SaveChangesAsync(ct);

        if (req.CreateMedicalRecord)
        {
            var record = MedicalRecord.Create(
                patient.Id,
                req.PersonalPathologicalHistory,
                req.FamilyDermatologicalHistory,
                req.KnownAllergies,
                req.CurrentMedications,
                req.IsAtopic, req.HasPhotodermatosis, req.Smoker,
                req.ConsentSigned, req.ConsentDate, req.AdditionalNotes);

            db.Set<MedicalRecord>().Add(record);
            await db.SaveChangesAsync(ct);
        }

        var saved = await db.Set<Patient>()
            .AsNoTracking()
            .Include(p => p.MedicalRecord).ThenInclude(r => r!.Visits)
            .FirstAsync(p => p.Id == patient.Id, ct);

        return TypedResults.Created($"/clinical/patients/{saved.Id}", PatientDetailDto.From(saved));
    }
}

public sealed class CreatePatientValidator : Validator<CreatePatientRequest>
{
    public CreatePatientValidator()
    {
        RuleFor(x => x.DocumentNumber).NotEmpty().MaximumLength(20);
        RuleFor(x => x.FullName).NotEmpty().MaximumLength(200);
        RuleFor(x => x.DateOfBirth).NotEmpty();
    }
}