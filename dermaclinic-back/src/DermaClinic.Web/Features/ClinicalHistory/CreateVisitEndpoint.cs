using System.Security.Claims;
using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

/// <summary>POST /clinical/medical-records/{medicalRecordId}/visits - create a new visit entry.</summary>
public sealed class CreateVisitEndpoint(AppDbContext db)
    : Endpoint<CreateVisitRequest, Results<Ok<VisitDto>, NotFound, ValidationProblem>>
{
    public override void Configure()
    {
        Post("/clinical/medical-records/{medicalRecordId}/visits");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "Create a new visit entry (read-only after creation)"; });
    }

    public override async Task<Results<Ok<VisitDto>, NotFound, ValidationProblem>>
        ExecuteAsync(CreateVisitRequest req, CancellationToken ct)
    {
        var record = await db.Set<MedicalRecord>()
            .FirstOrDefaultAsync(r => r.Id == req.MedicalRecordId, ct);
        if (record is null) return TypedResults.NotFound();

        var userIdClaim = HttpContext.User.FindFirstValue(ClaimTypes.NameIdentifier);
        if (!int.TryParse(userIdClaim, out var userId))
            return TypedResults.NotFound();

        var visit = Visit.Create(
            medicalRecordId  : req.MedicalRecordId,
            visitDate        : req.VisitDate,
            visitType        : req.VisitType,
            chiefComplaint   : req.ChiefComplaint,
            attendingDoctorId: userId,
            createdByUserId  : userId,
            symptomDuration  : req.SymptomDuration,
            evolutionNotes   : req.EvolutionNotes,
            generalExamination  : req.GeneralExamination,
            dermoscopicFindings  : req.DermoscopicFindings,
            assessmentAndPlan: req.AssessmentAndPlan,
            nextConsultationDate: req.NextConsultationDate);

        db.Set<Visit>().Add(visit);
        await db.SaveChangesAsync(ct);

        // Add child entities
        foreach (var f in req.Findings)
            db.Set<ExaminationFinding>().Add(ExaminationFinding.Create(
                visit.Id, f.BodyZone, f.PrimaryLesion, f.SecondaryLesion, f.Distribution,
                f.Color, f.Size, f.Morphology, f.Surface, f.IsPruriginous, f.IsPainful, f.Notes));

        foreach (var d in req.Diagnoses)
            db.Set<VisitDiagnosis>().Add(VisitDiagnosis.Create(
                visit.Id, d.DiagnosisCatalogId, d.DiagnosisType, d.IsPrimary, userId, d.Notes));

        foreach (var t in req.Treatments)
            db.Set<Treatment>().Add(Treatment.Create(
                visit.Id, userId, t.Dose, t.Frequency, t.Route,
                t.MedicationId, t.FreeTextMedication, t.DurationDays, t.Instructions,
                t.StartDate, t.EndDate));

        foreach (var s in req.Studies)
            db.Set<ComplementaryStudy>().Add(ComplementaryStudy.Create(
                visit.Id, s.StudyType, s.Name, userId, s.OrderedDate, notes: s.Notes));

        if (req.Findings.Any() || req.Diagnoses.Any() || req.Treatments.Any() || req.Studies.Any())
            await db.SaveChangesAsync(ct);

        // Reload with all includes
        var saved = await db.Set<Visit>()
            .AsNoTracking()
            .Include(v => v.Findings)
            .Include(v => v.Diagnoses).ThenInclude(d => d.DiagnosisCatalog)
            .Include(v => v.Treatments).ThenInclude(t => t.Medication)
            .Include(v => v.Studies)
            .FirstAsync(v => v.Id == visit.Id, ct);

        var doctor = await db.Set<User>()
            .AsNoTracking()
            .FirstOrDefaultAsync(u => u.Id == userId, ct);

        return TypedResults.Ok(VisitDto.From(saved, doctor?.FullName ?? "Unknown"));
    }
}

public sealed class CreateVisitValidator : Validator<CreateVisitRequest>
{
    public CreateVisitValidator()
    {
        RuleFor(x => x.ChiefComplaint).NotEmpty().MaximumLength(1000);
        RuleFor(x => x.VisitDate).NotEmpty();
        RuleFor(x => x.MedicalRecordId).GreaterThan(0);
    }
}