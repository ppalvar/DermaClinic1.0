using QuestPDF.Infrastructure;

namespace DermaClinic.Web.Domain.Pdf;

public interface IBlockBuilder
{
    IBlockBuilder Text(string content, PdfTextRole role = PdfTextRole.Body);
    IBlockBuilder HorizontalLine(float thicknessPt = 0.5f);
    IBlockBuilder Table(IEnumerable<IEnumerable<string>> rows, bool firstRowIsHeader = true);
    IBlockBuilder KeyValue(string label, string value);
    IBlockBuilder Spacer(float heightMm = 4f);
    IBlockBuilder Raw(Action<IContainer> action);
}