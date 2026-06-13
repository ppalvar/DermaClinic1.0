using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed class GetVisitsRequest { public int MedicalRecordId { get; init; } }

/// <summary>GET /clinical/medical-records/{medicalRecordId}/visits â€” paginated visit list.</summary>
public sealed class GetVisitsEndpoint(AppDbContext db)
    : Endpoint<GetVisitsRequest, Results<Ok<IReadOnlyList<VisitDto>>, NotFound>>
{
    public override void Configure()
    {
        Get("/clinical/medical-records/{medicalRecordId}/visits");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "List all visits for a medical record"; });
    }

    public override async Task<Results<Ok<IReadOnlyList<VisitDto>>, NotFound>>
        ExecuteAsync(GetVisitsRequest req, CancellationToken ct)
    {
        var recordExists = await db.Set<MedicalRecord>()
            .AnyAsync(r => r.Id == req.MedicalRecordId, ct);
        if (!recordExists) return TypedResults.NotFound();

        var visits = await db.Set<Visit>()
            .AsNoTracking()
            .Where(v => v.MedicalRecordId == req.MedicalRecordId)
            .Include(v => v.Findings)
            .Include(v => v.Diagnoses).ThenInclude(d => d.DiagnosisCatalog)
            .Include(v => v.Treatments).ThenInclude(t => t.Medication)
            .Include(v => v.Studies)
            .OrderByDescending(v => v.VisitDate)
            .ToListAsync(ct);

        // Fetch doctor names
        var doctorIds = visits.Select(v => v.AttendingDoctorId).Distinct().ToList();
        var doctors = await db.Set<User>()
            .AsNoTracking()
            .Where(u => doctorIds.Contains(u.Id))
            .ToDictionaryAsync(u => u.Id, u => u.FullName, ct);

        return TypedResults.Ok<IReadOnlyList<VisitDto>>(
            visits.Select(v =>
                VisitDto.From(v, doctors.GetValueOrDefault(v.AttendingDoctorId, "Unknown")))
            .ToList());
    }
}