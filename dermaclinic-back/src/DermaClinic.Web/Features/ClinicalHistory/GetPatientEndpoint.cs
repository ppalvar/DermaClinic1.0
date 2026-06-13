using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed class GetPatientRequest { public int Id { get; init; } }

/// <summary>GET /clinical/patients/{id} â€” get a single patient with their full medical record.</summary>
public sealed class GetPatientEndpoint(AppDbContext db)
    : Endpoint<GetPatientRequest, Results<Ok<PatientDetailDto>, NotFound>>
{
    public override void Configure()
    {
        Get("/clinical/patients/{id}");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "Get patient detail with medical record summary"; });
    }

    public override async Task<Results<Ok<PatientDetailDto>, NotFound>>
        ExecuteAsync(GetPatientRequest req, CancellationToken ct)
    {
        var patient = await db.Set<Patient>()
            .AsNoTracking()
            .Include(p => p.MedicalRecord)
                .ThenInclude(r => r!.Visits)
            .FirstOrDefaultAsync(p => p.Id == req.Id, ct);

        if (patient is null) return TypedResults.NotFound();

        return TypedResults.Ok(PatientDetailDto.From(patient));
    }
}