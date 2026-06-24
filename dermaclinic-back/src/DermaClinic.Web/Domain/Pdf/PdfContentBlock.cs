namespace DermaClinic.Web.Domain.Pdf;

public abstract record PdfContentBlock;

public sealed record PdfHeaderBlock(Action<IBlockBuilder> Configure) : PdfContentBlock;
public sealed record PdfFooterBlock(Action<IBlockBuilder> Configure) : PdfContentBlock;
public sealed record PdfSectionBlock(Action<IBlockBuilder> Configure) : PdfContentBlock;