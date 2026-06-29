using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Domain.Pdf;
using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Infrastructure.Data;
using DermaClinic.Web.Infrastructure.Pdf.Composers;
using FastEndpoints;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory.Public;

public sealed class ExportClinicalHistoryPdfRequest
{
    public string PatientCode { get; init; } = string.Empty;
    public string Lang { get; init; } = "es";
}

/// <summary>
/// GET /clinical/patients/{patientCode}/history/pdf
/// Exports a patient clinical history as PDF. No authentication required
/// (patients can download their own record using their unique code).
/// </summary>
public sealed class ExportClinicalHistoryPdfEndpoint(
    AppDbContext db,
    IPdfDocumentBuilder builder,
    IPdfExportService exporter)
    : Endpoint<ExportClinicalHistoryPdfRequest, object?>
{
    public override void Configure()
    {
        Get("/clinical/patients/{patientCode}/history/pdf");
        AllowAnonymous();
        Tags("Clinical History");
        Summary(s =>
        {
            s.Summary = "Export patient clinical history as PDF";
            s.Description = "Returns a PDF with the full clinical history in the requested language (es, en, pt). No authentication required.";
        });
    }

    public override async Task<object?> ExecuteAsync(ExportClinicalHistoryPdfRequest req, CancellationToken ct)
    {
        var patient = await db.Set<Patient>()
            .AsNoTracking()
            .Include(p => p.MedicalRecord)
                .ThenInclude(r => r!.Visits)
            .FirstOrDefaultAsync(p => p.PatientCode == req.PatientCode, ct);

        if (patient is null)
        {
            HttpContext.Response.StatusCode = StatusCodes.Status404NotFound;
            return null;
        }

        var visits = await LoadVisitsAsync(patient.MedicalRecord?.Id, ct);
        var lang   = NormaliseLang(req.Lang);

        var composer = new ClinicalHistoryPdfComposer(builder, lang);
        composer.Compose(PatientDetailDto.From(patient), visits);

        var style = PdfStyle.Default;

        HttpContext.Response.ContentType = "application/pdf";
        HttpContext.Response.Headers.Append(
            "Content-Disposition",
            $"inline; filename=\"historia-clinica-{patient.PatientCode}.pdf\"");

        await exporter.ExportAsync(builder, style, HttpContext.Response.Body, ct);
        return null;
    }

    private async Task<IReadOnlyList<VisitDto>> LoadVisitsAsync(int? medicalRecordId, CancellationToken ct)
    {
        if (medicalRecordId is null) return [];

        var visits = await db.Set<Visit>()
            .AsNoTracking()
            .Where(v => v.MedicalRecordId == medicalRecordId)
            .Include(v => v.Findings)
            .Include(v => v.Diagnoses).ThenInclude(d => d.DiagnosisCatalog)
            .Include(v => v.Treatments).ThenInclude(t => t.Medication)
            .Include(v => v.Studies)
            .OrderByDescending(v => v.VisitDate)
            .ToListAsync(ct);

        var doctorIds = visits.Select(v => v.AttendingDoctorId).Distinct().ToList();
        var doctors = await db.Set<User>()
            .AsNoTracking()
            .Where(u => doctorIds.Contains(u.Id))
            .ToDictionaryAsync(u => u.Id, u => u.FullName, ct);

        return visits
            .Select(v => VisitDto.From(v, doctors.GetValueOrDefault(v.AttendingDoctorId, "Unknown")))
            .ToList();
    }

    private static string NormaliseLang(string lang) =>
        lang?.ToLowerInvariant() switch
        {
            "en" => "en",
            "pt" => "pt",
            _    => "es"
        };
}