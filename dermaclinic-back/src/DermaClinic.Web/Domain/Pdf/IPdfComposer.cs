namespace DermaClinic.Web.Domain.Pdf;

/// <summary>
/// Defines the contract for a document composer that builds a complete PDF
/// from a given domain payload using an <see cref="IPdfDocumentBuilder"/>.
/// Implement one concrete composer per document type (clinical history, invoice, etc.)
/// </summary>
/// <typeparam name="TData">The domain payload type used to populate the document.</typeparam>
public interface IPdfComposer<TData>
{
    /// <summary>
    /// Populates the supplied builder with all sections for this
    /// document type and returns it ready to be passed to <see cref="IPdfExportService"/>.
    /// </summary>
    IPdfDocumentBuilder Compose(TData data);
}