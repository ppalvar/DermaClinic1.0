using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

/// <summary>GET /clinical/patients â€” list all patients with summary info.</summary>
public sealed class GetPatientsEndpoint(AppDbContext db)
    : EndpointWithoutRequest<Ok<IReadOnlyList<PatientDto>>>
{
    public override void Configure()
    {
        Get("/clinical/patients");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "List all patients (Admin / Doctor)"; });
    }

    public override async Task<Ok<IReadOnlyList<PatientDto>>>
        ExecuteAsync(CancellationToken ct)
    {
        var patients = await db.Set<Patient>()
            .AsNoTracking()
            .Include(p => p.MedicalRecord)
            .OrderBy(p => p.FullName)
            .ToListAsync(ct);

        return TypedResults.Ok<IReadOnlyList<PatientDto>>(
            patients.Select(PatientDto.From).ToList());
    }
}