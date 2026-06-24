namespace DermaClinic.Web.Domain.Pdf;

public interface IPdfDocumentBuilder
{
    IPdfDocumentBuilder WithStyle(PdfStyle style);
    IPdfDocumentBuilder Header(Action<IBlockBuilder> configure);
    IPdfDocumentBuilder Footer(Action<IBlockBuilder> configure);
    IPdfDocumentBuilder Section(Action<IBlockBuilder> configure);
    IReadOnlyList<PdfContentBlock> Build();
}