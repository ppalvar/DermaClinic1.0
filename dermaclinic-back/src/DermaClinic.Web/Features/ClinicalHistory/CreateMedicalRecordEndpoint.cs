using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed class CreateMedicalRecordRequest
{
    public int PatientId { get; init; }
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

/// <summary>POST /clinical/patients/{patientId}/medical-record - start clinical history for a patient.</summary>
public sealed class CreateMedicalRecordEndpoint(AppDbContext db)
    : Endpoint<CreateMedicalRecordRequest, Results<Created<PatientDetailDto>, NotFound, Conflict>>
{
    public override void Configure()
    {
        Post("/clinical/patients/{patientId}/medical-record");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "Create (start) the clinical history for a patient"; });
    }

    public override async Task<Results<Created<PatientDetailDto>, NotFound, Conflict>>
        ExecuteAsync(CreateMedicalRecordRequest req, CancellationToken ct)
    {
        var patient = await db.Set<Patient>()
            .Include(p => p.MedicalRecord).ThenInclude(r => r!.Visits)
            .FirstOrDefaultAsync(p => p.Id == req.PatientId, ct);

        if (patient is null) return TypedResults.NotFound();
        if (patient.MedicalRecord is not null) return TypedResults.Conflict();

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

        var saved = await db.Set<Patient>()
            .AsNoTracking()
            .Include(p => p.MedicalRecord).ThenInclude(r => r!.Visits)
            .FirstAsync(p => p.Id == patient.Id, ct);

        return TypedResults.Created($"/clinical/patients/{saved.Id}", PatientDetailDto.From(saved));
    }
}