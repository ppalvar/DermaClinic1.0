using DermaClinic.Web.Domain.Pdf;
using DermaClinic.Web.Features.ClinicalHistory;

namespace DermaClinic.Web.Infrastructure.Pdf;

public sealed class ClinicalHistoryPdfComposer
{
    private readonly IPdfDocumentBuilder _builder;
    private readonly string              _lang;

    public ClinicalHistoryPdfComposer(IPdfDocumentBuilder builder, string lang)
    {
        _builder = builder;
        _lang    = lang;
    }

    private string L(string key) => ClinicalHistoryLabels.Get(_lang, key);

    public IPdfDocumentBuilder Compose(PatientDetailDto patient, IReadOnlyList<VisitDto> visits)
    {
        _builder
            .WithStyle(PdfStyle.Default)
            .Header(BuildHeader)
            .Footer(BuildFooter);

        BuildPatientSection(patient);

        if (patient.MedicalRecord is not null)
            BuildMedicalRecordSection(patient.MedicalRecord);

        foreach (var visit in visits.OrderByDescending(v => v.VisitDate))
            BuildVisitSection(visit);

        return _builder;
    }

    private void BuildHeader(IBlockBuilder h)
    {
        h.Text(L("title"), PdfTextRole.H1);
        h.HorizontalLine();
        h.Spacer(2f);
    }

    private void BuildFooter(IBlockBuilder f)
    {
        f.HorizontalLine();
        f.Spacer(2f);
        f.Text($"{L("generatedOn")}: {DateTime.UtcNow:yyyy-MM-dd HH:mm} UTC", PdfTextRole.Caption);
    }

    private void BuildPatientSection(PatientDetailDto p)
    {
        _builder.Section(s =>
        {
            s.Text(L("patientInfo"), PdfTextRole.H2);
            s.Spacer();
            s.KeyValue(L("patientCode"),    p.PatientCode);
            s.KeyValue(L("fullName"),       p.FullName);
            s.KeyValue(L("dateOfBirth"),    p.DateOfBirth.ToString("yyyy-MM-dd"));
            s.KeyValue(L("age"),            $"{p.AgeYears} {L("years")}");
            s.KeyValue(L("biologicalSex"),  p.BiologicalSex);
            s.KeyValue(L("documentType"),   p.DocumentType);
            s.KeyValue(L("documentNumber"), p.DocumentNumber);

            if (!string.IsNullOrWhiteSpace(p.Phone))
                s.KeyValue(L("phone"), p.Phone);
            if (!string.IsNullOrWhiteSpace(p.Address))
                s.KeyValue(L("address"), p.Address);
            if (!string.IsNullOrWhiteSpace(p.Occupation))
                s.KeyValue(L("occupation"), p.Occupation);
            if (!string.IsNullOrWhiteSpace(p.SkinPhototype))
                s.KeyValue(L("skinPhototype"), p.SkinPhototype);
            if (!string.IsNullOrWhiteSpace(p.ReferredBy))
                s.KeyValue(L("referredBy"), p.ReferredBy);

            s.Spacer(6f);
        });
    }

    private void BuildMedicalRecordSection(MedicalRecordSummaryDto mr)
    {
        _builder.Section(s =>
        {
            s.Text(L("medicalBackground"), PdfTextRole.H2);
            s.Spacer();

            if (!string.IsNullOrWhiteSpace(mr.PersonalPathologicalHistory))
                s.KeyValue(L("personalHistory"), mr.PersonalPathologicalHistory);
            if (!string.IsNullOrWhiteSpace(mr.FamilyDermatologicalHistory))
                s.KeyValue(L("familyHistory"), mr.FamilyDermatologicalHistory);
            if (!string.IsNullOrWhiteSpace(mr.KnownAllergies))
                s.KeyValue(L("knownAllergies"), mr.KnownAllergies);
            if (!string.IsNullOrWhiteSpace(mr.CurrentMedications))
                s.KeyValue(L("currentMedications"), mr.CurrentMedications);

            s.KeyValue(L("isAtopic"),          mr.IsAtopic          ? L("yes") : L("no"));
            s.KeyValue(L("hasPhotodermatosis"), mr.HasPhotodermatosis ? L("yes") : L("no"));
            s.KeyValue(L("smoker"),            mr.Smoker            ? L("yes") : L("no"));
            s.KeyValue(L("consentSigned"),     mr.ConsentSigned     ? L("yes") : L("no"));

            if (mr.ConsentDate.HasValue)
                s.KeyValue(L("consentDate"), mr.ConsentDate.Value.ToString("yyyy-MM-dd"));
            if (!string.IsNullOrWhiteSpace(mr.AdditionalNotes))
                s.KeyValue(L("additionalNotes"), mr.AdditionalNotes);

            s.Spacer(6f);
        });
    }

    private void BuildVisitSection(VisitDto v)
    {
        _builder.Section(s =>
        {
            var heading = $"{L("visitDate")}: {v.VisitDate:yyyy-MM-dd}  |  {v.VisitType}";
            s.Text(heading, PdfTextRole.H3);

            if (v.IsLocked)
                s.Text(L("locked"), PdfTextRole.Caption);

            s.Spacer(2f);
            s.KeyValue(L("attendingDoctor"), v.AttendingDoctorName);
            s.KeyValue(L("chiefComplaint"),  v.ChiefComplaint);

            if (!string.IsNullOrWhiteSpace(v.SymptomDuration))
                s.KeyValue(L("symptomDuration"), v.SymptomDuration);
            if (!string.IsNullOrWhiteSpace(v.EvolutionNotes))
                s.KeyValue(L("evolutionNotes"), v.EvolutionNotes);
            if (!string.IsNullOrWhiteSpace(v.GeneralExamination))
                s.KeyValue(L("generalExamination"), v.GeneralExamination);
            if (!string.IsNullOrWhiteSpace(v.DermoscopicFindings))
                s.KeyValue(L("dermoscopicFindings"), v.DermoscopicFindings);
            if (!string.IsNullOrWhiteSpace(v.AssessmentAndPlan))
                s.KeyValue(L("assessmentAndPlan"), v.AssessmentAndPlan);

            if (v.Findings.Count > 0)
            {
                s.Spacer(3f);
                s.Text(L("findings"), PdfTextRole.Strong);
                s.Table(BuildFindingsRows(v.Findings));
            }

            if (v.Diagnoses.Count > 0)
            {
                s.Spacer(3f);
                s.Text(L("diagnoses"), PdfTextRole.Strong);
                s.Table(BuildDiagnosesRows(v.Diagnoses));
            }

            if (v.Treatments.Count > 0)
            {
                s.Spacer(3f);
                s.Text(L("treatments"), PdfTextRole.Strong);
                s.Table(BuildTreatmentsRows(v.Treatments));
            }

            if (v.Studies.Count > 0)
            {
                s.Spacer(3f);
                s.Text(L("studies"), PdfTextRole.Strong);
                s.Table(BuildStudiesRows(v.Studies));
            }

            s.Spacer(8f);
            s.HorizontalLine();
            s.Spacer(4f);
        });
    }

    private IEnumerable<IEnumerable<string>> BuildFindingsRows(List<ExaminationFindingDto> items)
    {
        yield return new[] { L("colBodyZone"), L("colPrimaryLesion"), L("colSecondaryLesion"), L("colDistribution"), L("colNotes") };
        foreach (var f in items)
            yield return new[] { f.BodyZone, f.PrimaryLesion, f.SecondaryLesion, f.Distribution, f.Notes ?? "" };
    }

    private IEnumerable<IEnumerable<string>> BuildDiagnosesRows(List<VisitDiagnosisDto> items)
    {
        yield return new[] { L("colDiagnosis"), L("colIcd"), L("colType"), L("colPrimary"), L("colNotes") };
        foreach (var d in items)
            yield return new[] { d.DiagnosisName, d.IcdCode ?? "", d.DiagnosisType, d.IsPrimary ? L("yes") : L("no"), d.Notes ?? "" };
    }

    private IEnumerable<IEnumerable<string>> BuildTreatmentsRows(List<TreatmentDto> items)
    {
        yield return new[] { L("colMedication"), L("colDose"), L("colFrequency"), L("colDuration"), L("colRoute") };
        foreach (var t in items)
        {
            var medName = t.MedicationName ?? t.FreeTextMedication ?? "";
            yield return new[] { medName, t.Dose, t.Frequency, t.DurationDays?.ToString() ?? "", t.Route };
        }
    }

    private IEnumerable<IEnumerable<string>> BuildStudiesRows(List<ComplementaryStudyDto> items)
    {
        yield return new[] { L("colStudy"), L("colResult"), L("colAbnormal"), L("colNotes") };
        foreach (var s in items)
            yield return new[] { s.Name, s.Result ?? "", s.IsAbnormal ? L("yes") : L("no"), s.Notes ?? "" };
    }
}