namespace DermaClinic.Web.Domain.Pdf;

public interface IPdfStyleProvider
{
    Task<PdfStyle> LoadAsync(string json, CancellationToken ct = default);
}