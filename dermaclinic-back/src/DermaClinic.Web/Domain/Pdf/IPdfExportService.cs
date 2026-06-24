namespace DermaClinic.Web.Domain.Pdf;

public interface IPdfExportService
{
    Task ExportAsync(
        IPdfDocumentBuilder builder,
        PdfStyle style,
        Stream output,
        CancellationToken ct = default);
}