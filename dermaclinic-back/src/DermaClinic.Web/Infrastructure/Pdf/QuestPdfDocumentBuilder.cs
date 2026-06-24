using DermaClinic.Web.Domain.Pdf;

namespace DermaClinic.Web.Infrastructure.Pdf;

public sealed class QuestPdfDocumentBuilder : IPdfDocumentBuilder
{
    private PdfStyle _style = PdfStyle.Default;
    private readonly List<PdfContentBlock> _blocks = [];

    internal PdfStyle Style => _style;

    public IPdfDocumentBuilder WithStyle(PdfStyle style) { _style = style; return this; }

    public IPdfDocumentBuilder Header(Action<IBlockBuilder> configure)
    {
        _blocks.Add(new PdfHeaderBlock(configure));
        return this;
    }

    public IPdfDocumentBuilder Footer(Action<IBlockBuilder> configure)
    {
        _blocks.Add(new PdfFooterBlock(configure));
        return this;
    }

    public IPdfDocumentBuilder Section(Action<IBlockBuilder> configure)
    {
        _blocks.Add(new PdfSectionBlock(configure));
        return this;
    }

    public IReadOnlyList<PdfContentBlock> Build() => _blocks.AsReadOnly();
}