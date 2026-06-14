using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

// ---------------------------------------------------------------------------
// DTOs
// ---------------------------------------------------------------------------
public sealed record DiagnosisCreateRequest(
    string Name, string? IcdCode, DiagnosisCategory Category, string? Description);

public sealed record DiagnosisUpdateRequest(
    int Id, string Name, string? IcdCode, DiagnosisCategory Category, string? Description, bool IsActive);

public sealed record MedicationCreateRequest(
    string GenericName, string? CommercialName, MedicationForm Form,
    string? DefaultConcentration, bool IsCompound, string? Notes);

public sealed record MedicationUpdateRequest(
    int Id, string GenericName, string? CommercialName, MedicationForm Form,
    string? DefaultConcentration, bool IsCompound, string? Notes, bool IsActive);

// ---------------------------------------------------------------------------
// Diagnosis Catalog CRUD
// ---------------------------------------------------------------------------

/// <summary>GET /clinical/nomenclator/diagnoses</summary>
public sealed class GetAllDiagnosesEndpoint(AppDbContext db)
    : EndpointWithoutRequest<Ok<IReadOnlyList<DiagnosisCatalogDto>>>
{
    public override void Configure()
    {
        Get("/clinical/nomenclator/diagnoses");
        Roles("Admin", "Doctor");
        Tags("Nomenclators");
        Summary(s => { s.Summary = "Get full diagnosis catalog (active + inactive)"; });
    }

    public override async Task<Ok<IReadOnlyList<DiagnosisCatalogDto>>> ExecuteAsync(CancellationToken ct)
    {
        var list = await db.Set<DiagnosisCatalog>().AsNoTracking().OrderBy(d => d.Name).ToListAsync(ct);
        return TypedResults.Ok<IReadOnlyList<DiagnosisCatalogDto>>(list.Select(DiagnosisCatalogDto.From).ToList());
    }
}

/// <summary>POST /clinical/nomenclator/diagnoses</summary>
public sealed class CreateDiagnosisEndpoint(AppDbContext db)
    : Endpoint<DiagnosisCreateRequest, Results<Created<DiagnosisCatalogDto>, ValidationProblem>>
{
    public override void Configure()
    {
        Post("/clinical/nomenclator/diagnoses");
        Roles("Admin");
        Tags("Nomenclators");
        Summary(s => { s.Summary = "Add a new diagnosis to the catalog"; });
    }

    public override async Task<Results<Created<DiagnosisCatalogDto>, ValidationProblem>>
        ExecuteAsync(DiagnosisCreateRequest req, CancellationToken ct)
    {
        var diag = DiagnosisCatalog.Create(req.Name, req.Category, req.IcdCode, req.Description);
        db.Set<DiagnosisCatalog>().Add(diag);
        await db.SaveChangesAsync(ct);
        return TypedResults.Created($"/clinical/nomenclator/diagnoses/{diag.Id}", DiagnosisCatalogDto.From(diag));
    }
}

/// <summary>PUT /clinical/nomenclator/diagnoses/{id}</summary>
public sealed class UpdateDiagnosisEndpoint(AppDbContext db)
    : Endpoint<DiagnosisUpdateRequest, Results<Ok<DiagnosisCatalogDto>, NotFound, ValidationProblem>>
{
    public override void Configure()
    {
        Put("/clinical/nomenclator/diagnoses/{id}");
        Roles("Admin");
        Tags("Nomenclators");
        Summary(s => { s.Summary = "Update a diagnosis catalog entry"; });
    }

    public override async Task<Results<Ok<DiagnosisCatalogDto>, NotFound, ValidationProblem>>
        ExecuteAsync(DiagnosisUpdateRequest req, CancellationToken ct)
    {
        var diag = await db.Set<DiagnosisCatalog>().FindAsync([req.Id], ct);
        if (diag is null) return TypedResults.NotFound();
        diag.Update(req.Name, req.Category, req.IcdCode, req.Description, req.IsActive);
        await db.SaveChangesAsync(ct);
        return TypedResults.Ok(DiagnosisCatalogDto.From(diag));
    }
}

// ---------------------------------------------------------------------------
// Medication Catalog CRUD
// ---------------------------------------------------------------------------

/// <summary>GET /clinical/nomenclator/medications</summary>
public sealed class GetAllMedicationsEndpoint(AppDbContext db)
    : EndpointWithoutRequest<Ok<IReadOnlyList<MedicationDto>>>
{
    public override void Configure()
    {
        Get("/clinical/nomenclator/medications");
        Roles("Admin", "Doctor");
        Tags("Nomenclators");
        Summary(s => { s.Summary = "Get full medication catalog (active + inactive)"; });
    }

    public override async Task<Ok<IReadOnlyList<MedicationDto>>> ExecuteAsync(CancellationToken ct)
    {
        var list = await db.Set<Medication>()
            .Include(m => m.Ingredients)
            .AsNoTracking()
            .OrderBy(m => m.GenericName)
            .ToListAsync(ct);
        return TypedResults.Ok<IReadOnlyList<MedicationDto>>(list.Select(MedicationDto.From).ToList());
    }
}

/// <summary>POST /clinical/nomenclator/medications</summary>
public sealed class CreateMedicationEndpoint(AppDbContext db)
    : Endpoint<MedicationCreateRequest, Results<Created<MedicationDto>, ValidationProblem>>
{
    public override void Configure()
    {
        Post("/clinical/nomenclator/medications");
        Roles("Admin");
        Tags("Nomenclators");
        Summary(s => { s.Summary = "Add a new medication to the catalog"; });
    }

    public override async Task<Results<Created<MedicationDto>, ValidationProblem>>
        ExecuteAsync(MedicationCreateRequest req, CancellationToken ct)
    {
        var med = Medication.Create(req.GenericName, req.Form, req.CommercialName,
            req.DefaultConcentration, req.IsCompound, req.Notes);
        db.Set<Medication>().Add(med);
        await db.SaveChangesAsync(ct);
        return TypedResults.Created($"/clinical/nomenclator/medications/{med.Id}", MedicationDto.From(med));
    }
}

/// <summary>PUT /clinical/nomenclator/medications/{id}</summary>
public sealed class UpdateMedicationEndpoint(AppDbContext db)
    : Endpoint<MedicationUpdateRequest, Results<Ok<MedicationDto>, NotFound, ValidationProblem>>
{
    public override void Configure()
    {
        Put("/clinical/nomenclator/medications/{id}");
        Roles("Admin");
        Tags("Nomenclators");
        Summary(s => { s.Summary = "Update a medication catalog entry"; });
    }

    public override async Task<Results<Ok<MedicationDto>, NotFound, ValidationProblem>>
        ExecuteAsync(MedicationUpdateRequest req, CancellationToken ct)
    {
        var med = await db.Set<Medication>().FindAsync([req.Id], ct);
        if (med is null) return TypedResults.NotFound();
        med.Update(req.GenericName, req.Form, req.CommercialName,
            req.DefaultConcentration, req.IsCompound, req.Notes, req.IsActive);
        await db.SaveChangesAsync(ct);
        return TypedResults.Ok(MedicationDto.From(med));
    }
}

// ---------------------------------------------------------------------------
// Validators
// ---------------------------------------------------------------------------
public sealed class DiagnosisCreateValidator : Validator<DiagnosisCreateRequest>
{
    public DiagnosisCreateValidator() { RuleFor(x => x.Name).NotEmpty().MaximumLength(300); }
}
public sealed class DiagnosisUpdateValidator : Validator<DiagnosisUpdateRequest>
{
    public DiagnosisUpdateValidator() { RuleFor(x => x.Name).NotEmpty().MaximumLength(300); }
}
public sealed class MedicationCreateValidator : Validator<MedicationCreateRequest>
{
    public MedicationCreateValidator() { RuleFor(x => x.GenericName).NotEmpty().MaximumLength(200); }
}
public sealed class MedicationUpdateValidator : Validator<MedicationUpdateRequest>
{
    public MedicationUpdateValidator() { RuleFor(x => x.GenericName).NotEmpty().MaximumLength(200); }
}