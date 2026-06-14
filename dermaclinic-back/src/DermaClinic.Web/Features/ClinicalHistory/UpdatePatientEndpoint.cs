using System.Security.Claims;
using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed class UpdatePatientRequest
{
    public int Id { get; init; }
    public string FullName { get; init; } = string.Empty;
    public string? Email { get; init; }
    public string? Phone { get; init; }
    public string? Address { get; init; }
    public string? Occupation { get; init; }
    public SkinPhototype? SkinPhototype { get; init; }
    public string? ReferredBy { get; init; }

    // MedicalRecord fields (only updated if patient has one)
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

/// <summary>PUT /clinical/patients/{id} - update basic patient and medical-record data.</summary>
public sealed class UpdatePatientEndpoint(AppDbContext db)
    : Endpoint<UpdatePatientRequest, Results<Ok<PatientDetailDto>, NotFound, ValidationProblem>>
{
    public override void Configure()
    {
        Put("/clinical/patients/{id}");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "Update patient basic data and/or clinical history base data"; });
    }

    public override async Task<Results<Ok<PatientDetailDto>, NotFound, ValidationProblem>>
        ExecuteAsync(UpdatePatientRequest req, CancellationToken ct)
    {
        var userIdClaim = HttpContext.User.FindFirstValue(ClaimTypes.NameIdentifier);
        int.TryParse(userIdClaim, out var userId);

        var patient = await db.Set<Patient>()
            .Include(p => p.MedicalRecord).ThenInclude(r => r!.Visits)
            .FirstOrDefaultAsync(p => p.Id == req.Id, ct);

        if (patient is null) return TypedResults.NotFound();

        patient.Update(
            req.FullName, req.Email, req.Phone, req.Address,
            req.Occupation, req.SkinPhototype, req.ReferredBy,
            editedByUserId: userId > 0 ? userId : null);

        if (patient.MedicalRecord is not null)
        {
            patient.MedicalRecord.Update(
                req.PersonalPathologicalHistory,
                req.FamilyDermatologicalHistory,
                req.KnownAllergies,
                req.CurrentMedications,
                req.IsAtopic, req.HasPhotodermatosis, req.Smoker,
                req.ConsentSigned, req.ConsentDate, req.AdditionalNotes,
                editedByUserId: userId > 0 ? userId : null);
        }

        await db.SaveChangesAsync(ct);
        return TypedResults.Ok(PatientDetailDto.From(patient));
    }
}

public sealed class UpdatePatientValidator : Validator<UpdatePatientRequest>
{
    public UpdatePatientValidator()
    {
        RuleFor(x => x.FullName).NotEmpty().MaximumLength(200);
    }
}