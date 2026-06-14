using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed record MedicationDto(
    int Id, string GenericName, string? CommercialName,
    string Form, string? DefaultConcentration,
    bool IsCompound, string? Notes,
    List<MedicationIngredientDto> Ingredients)
{
    public static MedicationDto From(Medication medication)
    {
        return new(medication.Id,
                    medication.GenericName,
                    medication.CommercialName,
                    medication.Form.ToString(),
                    medication.DefaultConcentration,
                    medication.IsCompound,
                    medication.Notes,
                    medication.Ingredients.Select(MedicationIngredientDto.From).ToList());
    }
}

public sealed record MedicationIngredientDto(
    int Id, string ActiveSubstance, string? Concentration, string? Notes)
{
    public static MedicationIngredientDto From(MedicationIngredient ingredient)
    {
        return new(ingredient.Id,
                    ingredient.ActiveSubstance,
                    ingredient.Concentration,
                    ingredient.Notes);
    }
}

/// <summary>GET /clinical/medications - returns the active medication catalog.</summary>
public sealed class GetMedicationsEndpoint(AppDbContext db)
    : EndpointWithoutRequest<Ok<IReadOnlyList<MedicationDto>>>
{
    public override void Configure()
    {
        Get("/clinical/medications");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "List active medications in the catalog"; });
    }

    public override async Task<Ok<IReadOnlyList<MedicationDto>>>
        ExecuteAsync(CancellationToken ct)
    {
        var meds = await db.Set<Medication>()
            .AsNoTracking()
            .Where(m => m.IsActive)
            .Include(m => m.Ingredients)
            .OrderBy(m => m.GenericName)
            .ToListAsync(ct);

        return TypedResults.Ok<IReadOnlyList<MedicationDto>>(meds.Select(m =>
            new MedicationDto(m.Id, m.GenericName, m.CommercialName, m.Form.ToString(),
                m.DefaultConcentration, m.IsCompound, m.Notes,
                m.Ingredients.Select(i => new MedicationIngredientDto(
                    i.Id, i.ActiveSubstance, i.Concentration, i.Notes)).ToList()))
            .ToList());
    }
}