using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed record DiagnosisCatalogDto(
    int Id, string Name, string? IcdCode, string Category, string? Description)
{
    public static DiagnosisCatalogDto From(DiagnosisCatalog diagnosisCatalog)
    {
        return new(diagnosisCatalog.Id,
                    diagnosisCatalog.Name,
                    diagnosisCatalog.IcdCode,
                    diagnosisCatalog.Category.ToString(),
                    diagnosisCatalog.Description);
    } 
}

/// <summary>GET /clinical/diagnoses - returns active diagnosis catalog.</summary>
public sealed class GetDiagnosisCatalogEndpoint(AppDbContext db)
    : EndpointWithoutRequest<Ok<IReadOnlyList<DiagnosisCatalogDto>>>
{
    public override void Configure()
    {
        Get("/clinical/diagnoses");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "List active diagnoses catalog (CIE-10)"; });
    }

    public override async Task<Ok<IReadOnlyList<DiagnosisCatalogDto>>>
        ExecuteAsync(CancellationToken ct)
    {
        var list = await db.Set<DiagnosisCatalog>()
            .AsNoTracking()
            .Where(d => d.IsActive)
            .OrderBy(d => d.Category)
            .ThenBy(d => d.Name)
            .ToListAsync(ct);

        return TypedResults.Ok<IReadOnlyList<DiagnosisCatalogDto>>(
            list.Select(d => new DiagnosisCatalogDto(
                d.Id, d.Name, d.IcdCode, d.Category.ToString(), d.Description))
            .ToList());
    }
}