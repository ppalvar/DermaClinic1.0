using DermaClinic.Web.Domain.Pdf;
using QuestPDF.Fluent;
using QuestPDF.Infrastructure;

namespace DermaClinic.Web.Infrastructure.Pdf;

internal sealed class QuestPdfBlockBuilder : IBlockBuilder
{
    private readonly ColumnDescriptor _col;
    private readonly PdfStyle         _style;

    public QuestPdfBlockBuilder(ColumnDescriptor col, PdfStyle style)
    {
        _col   = col;
        _style = style;
    }

    public IBlockBuilder Text(string content, PdfTextRole role = PdfTextRole.Body)
    {
        _col.Item().Text(t =>
        {
            switch (role)
            {
                case PdfTextRole.H1:
                    t.Span(content).FontSize(_style.Text.H1Size).Bold()
                     .FontColor(_style.ColorPrimary).FontFamily(_style.FontHeading);
                    break;
                case PdfTextRole.H2:
                    t.Span(content).FontSize(_style.Text.H2Size).Bold()
                     .FontColor(_style.ColorPrimary).FontFamily(_style.FontHeading);
                    break;
                case PdfTextRole.H3:
                    t.Span(content).FontSize(_style.Text.H3Size).SemiBold()
                     .FontColor(_style.ColorPrimary).FontFamily(_style.FontHeading);
                    break;
                case PdfTextRole.Caption:
                    t.Span(content).FontSize(_style.Text.CaptionSize)
                     .FontColor(_style.ColorMuted).FontFamily(_style.FontDefault);
                    break;
                case PdfTextRole.Muted:
                    t.Span(content).FontSize(_style.Text.BodySize)
                     .FontColor(_style.ColorMuted).FontFamily(_style.FontDefault);
                    break;
                case PdfTextRole.Strong:
                    t.Span(content).FontSize(_style.Text.BodySize).Bold()
                     .FontColor(_style.ColorText).FontFamily(_style.FontDefault);
                    break;
                default:
                    t.Span(content).FontSize(_style.Text.BodySize)
                     .FontColor(_style.ColorText).FontFamily(_style.FontDefault)
                     .LineHeight(_style.Text.LineHeight);
                    break;
            }
        });
        return this;
    }

    public IBlockBuilder HorizontalLine(float thicknessPt = 0.5f)
    {
        _col.Item().LineHorizontal(thicknessPt).LineColor(_style.ColorBorder);
        return this;
    }

    public IBlockBuilder Table(IEnumerable<IEnumerable<string>> rows, bool firstRowIsHeader = true)
    {
        var rowList = rows.Select(r => r.ToList()).ToList();
        if (rowList.Count == 0) return this;

        int colCount = rowList.Max(r => r.Count);

        _col.Item().Table(table =>
        {
            table.ColumnsDefinition(cols =>
            {
                for (int i = 0; i < colCount; i++) cols.RelativeColumn();
            });

            for (int rowIdx = 0; rowIdx < rowList.Count; rowIdx++)
            {
                bool isHeader = firstRowIsHeader && rowIdx == 0;
                bool isAlt    = !isHeader && rowIdx % 2 == 0;
                var  cells    = rowList[rowIdx];

                for (int colIdx = 0; colIdx < colCount; colIdx++)
                {
                    string cellText = colIdx < cells.Count ? cells[colIdx] : string.Empty;

                    table.Cell().Element(cell =>
                    {
                        var styled = cell
                            .Border(0.5f).BorderColor(_style.Table.BorderColor)
                            .Padding(_style.Table.CellPaddingMm);

                        if (isHeader)   styled = styled.Background(_style.Table.HeaderBackgroundColor);
                        else if (isAlt) styled = styled.Background(_style.Table.RowAlternateColor);
                        else            styled = styled.Background("#FFFFFF");

                        styled.Text(t =>
                        {
                            var span = t.Span(cellText).FontSize(_style.Text.BodySize)
                                        .FontFamily(_style.FontDefault);
                            if (isHeader) span.Bold().FontColor(_style.Table.HeaderTextColor);
                            else          span.FontColor(_style.ColorText);
                        });
                    });
                }
            }
        });

        return this;
    }

    public IBlockBuilder KeyValue(string label, string value)
    {
        _col.Item().Row(row =>
        {
            row.RelativeItem(3).Text(t =>
                t.Span(label).FontSize(_style.Text.BodySize).Bold()
                 .FontColor(_style.ColorMuted).FontFamily(_style.FontDefault));

            row.RelativeItem(7).Text(t =>
                t.Span(value).FontSize(_style.Text.BodySize)
                 .FontColor(_style.ColorText).FontFamily(_style.FontDefault));
        });
        return this;
    }

    public IBlockBuilder Spacer(float heightMm = 4f)
    {
        _col.Item().Height(heightMm);
        return this;
    }

    public IBlockBuilder Raw(Action<IContainer> action)
    {
        action(_col.Item());
        return this;
    }
}