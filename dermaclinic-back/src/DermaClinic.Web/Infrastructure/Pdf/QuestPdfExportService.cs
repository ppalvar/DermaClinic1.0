using DermaClinic.Web.Domain.Pdf;
using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;

namespace DermaClinic.Web.Infrastructure.Pdf;

public sealed class QuestPdfExportService : IPdfExportService
{
    public Task ExportAsync(
        IPdfDocumentBuilder builder,
        PdfStyle style,
        Stream output,
        CancellationToken ct = default)
    {
        var blocks = builder.Build();

        return Task.Run(async () =>
        {
            ct.ThrowIfCancellationRequested();

            var document = Document.Create(container =>
            {
                container.Page(page =>
                {
                    ApplyPageStyle(page, style);

                    var headerBlock = blocks.OfType<PdfHeaderBlock>().FirstOrDefault();
                    if (headerBlock is not null)
                        page.Header().Column(col =>
                        {
                            col.Spacing(0);
                            headerBlock.Configure(new QuestPdfBlockBuilder(col, style));
                        });

                    var footerBlock = blocks.OfType<PdfFooterBlock>().FirstOrDefault();
                    if (footerBlock is not null)
                        page.Footer().Column(col =>
                        {
                            col.Spacing(0);
                            footerBlock.Configure(new QuestPdfBlockBuilder(col, style));
                        });

                    var sections = blocks.OfType<PdfSectionBlock>().ToList();
                    if (sections.Count > 0)
                    {
                        page.Content().Column(col =>
                        {
                            col.Spacing(0);
                            foreach (var section in sections)
                            {
                                col.Item().Column(inner =>
                                {
                                    inner.Spacing(0);
                                    section.Configure(new QuestPdfBlockBuilder(inner, style));
                                });
                            }
                        });
                    }
                });
            });

            try
            {
                using var ms = new MemoryStream();
                document.GeneratePdf(ms);
                ms.Position = 0;
                await ms.CopyToAsync(output, ct);
            }
            catch (Exception ex) { throw new PdfExportException($"PDF generation failed: {ex.Message}", ex); }
        }, ct);
    }

    private static void ApplyPageStyle(PageDescriptor page, PdfStyle style)
    {
        page.Size(ResolvePageSize(style.Page.Size, style.Page.Orientation));
        page.MarginTop(style.Page.MarginTopMm, QuestPDF.Infrastructure.Unit.Millimetre);
        page.MarginBottom(style.Page.MarginBottomMm, QuestPDF.Infrastructure.Unit.Millimetre);
        page.MarginLeft(style.Page.MarginLeftMm, QuestPDF.Infrastructure.Unit.Millimetre);
        page.MarginRight(style.Page.MarginRightMm, QuestPDF.Infrastructure.Unit.Millimetre);
        page.PageColor(style.Page.BackgroundColor);
        page.DefaultTextStyle(t =>
            t.FontFamily(style.FontDefault)
             .FontSize(style.Text.BodySize)
             .FontColor(style.ColorText)
             .LineHeight(style.Text.LineHeight));
    }

    private static PageSize ResolvePageSize(string size, string orientation)
    {
        var baseSize = size.ToUpperInvariant() switch
        {
            "A3" => PageSizes.A3,
            "A5" => PageSizes.A5,
            "LETTER" => PageSizes.Letter,
            "LEGAL" => PageSizes.Legal,
            _ => PageSizes.A4
        };
        return orientation.Equals("Landscape", StringComparison.OrdinalIgnoreCase)
            ? baseSize.Landscape()
            : baseSize;
    }
}