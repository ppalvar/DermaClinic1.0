using System.Text.Json;
using System.Text.Json.Serialization;
using DermaClinic.Web.Domain.Pdf;

namespace DermaClinic.Web.Infrastructure.Pdf;

public sealed class JsonPdfStyleProvider : IPdfStyleProvider
{
    private static readonly JsonSerializerOptions _opts = new()
    {
        PropertyNameCaseInsensitive = true,
        DefaultIgnoreCondition      = JsonIgnoreCondition.WhenWritingNull,
        NumberHandling              = JsonNumberHandling.AllowReadingFromString,
        Converters                  = { new JsonStringEnumConverter() }
    };

    public Task<PdfStyle> LoadAsync(string json, CancellationToken ct = default)
    {
        if (string.IsNullOrWhiteSpace(json))
            return Task.FromResult(PdfStyle.Default);

        try
        {
            var dto   = JsonSerializer.Deserialize<PdfStyleDto>(json, _opts)
                        ?? throw new PdfStyleException("JSON deserialised to null.");
            return Task.FromResult(Map(dto));
        }
        catch (JsonException ex)
        {
            throw new PdfStyleException($"Invalid style JSON: {ex.Message}", ex);
        }
    }

    private static PdfStyle Map(PdfStyleDto dto)
    {
        var b = PdfStyle.Default;
        return b with
        {
            LayoutName     = dto.LayoutName    ?? b.LayoutName,
            FontDefault    = dto.Fonts?.Default ?? b.FontDefault,
            FontHeading    = dto.Fonts?.Heading ?? b.FontHeading,
            FontMono       = dto.Fonts?.Mono    ?? b.FontMono,
            ColorPrimary   = dto.Colors?.Primary   ?? b.ColorPrimary,
            ColorSecondary = dto.Colors?.Secondary ?? b.ColorSecondary,
            ColorAccent    = dto.Colors?.Accent    ?? b.ColorAccent,
            ColorText      = dto.Colors?.Text      ?? b.ColorText,
            ColorMuted     = dto.Colors?.Muted     ?? b.ColorMuted,
            ColorBorder    = dto.Colors?.Border    ?? b.ColorBorder,
            Page = b.Page with
            {
                Size            = dto.Page?.Size            ?? b.Page.Size,
                Orientation     = dto.Page?.Orientation     ?? b.Page.Orientation,
                MarginTopMm     = dto.Page?.MarginTopMm     ?? b.Page.MarginTopMm,
                MarginBottomMm  = dto.Page?.MarginBottomMm  ?? b.Page.MarginBottomMm,
                MarginLeftMm    = dto.Page?.MarginLeftMm    ?? b.Page.MarginLeftMm,
                MarginRightMm   = dto.Page?.MarginRightMm   ?? b.Page.MarginRightMm,
                BackgroundColor = dto.Page?.BackgroundColor ?? b.Page.BackgroundColor
            },
            Text = b.Text with
            {
                BodySize    = dto.Text?.BodySize    ?? b.Text.BodySize,
                CaptionSize = dto.Text?.CaptionSize ?? b.Text.CaptionSize,
                H1Size      = dto.Text?.H1Size      ?? b.Text.H1Size,
                H2Size      = dto.Text?.H2Size      ?? b.Text.H2Size,
                H3Size      = dto.Text?.H3Size      ?? b.Text.H3Size,
                LineHeight  = dto.Text?.LineHeight  ?? b.Text.LineHeight
            },
            Table = b.Table with
            {
                HeaderBackgroundColor = dto.Table?.HeaderBackgroundColor ?? b.Table.HeaderBackgroundColor,
                HeaderTextColor       = dto.Table?.HeaderTextColor       ?? b.Table.HeaderTextColor,
                RowAlternateColor     = dto.Table?.RowAlternateColor     ?? b.Table.RowAlternateColor,
                BorderColor           = dto.Table?.BorderColor           ?? b.Table.BorderColor,
                CellPaddingMm         = dto.Table?.CellPaddingMm         ?? b.Table.CellPaddingMm
            }
        };
    }

    private sealed class PdfStyleDto
    {
        public string?    LayoutName { get; init; }
        public PageDto?   Page       { get; init; }
        public FontsDto?  Fonts      { get; init; }
        public ColorsDto? Colors     { get; init; }
        public TextDto?   Text       { get; init; }
        public TableDto?  Table      { get; init; }
    }

    private sealed class PageDto
    {
        public string? Size            { get; init; }
        public string? Orientation     { get; init; }
        public float?  MarginTopMm     { get; init; }
        public float?  MarginBottomMm  { get; init; }
        public float?  MarginLeftMm    { get; init; }
        public float?  MarginRightMm   { get; init; }
        public string? BackgroundColor { get; init; }
    }

    private sealed class FontsDto
    {
        public string? Default { get; init; }
        public string? Heading { get; init; }
        public string? Mono    { get; init; }
    }

    private sealed class ColorsDto
    {
        public string? Primary   { get; init; }
        public string? Secondary { get; init; }
        public string? Accent    { get; init; }
        public string? Text      { get; init; }
        public string? Muted     { get; init; }
        public string? Border    { get; init; }
    }

    private sealed class TextDto
    {
        public float? BodySize    { get; init; }
        public float? CaptionSize { get; init; }
        public float? H1Size      { get; init; }
        public float? H2Size      { get; init; }
        public float? H3Size      { get; init; }
        public float? LineHeight  { get; init; }
    }

    private sealed class TableDto
    {
        public string? HeaderBackgroundColor { get; init; }
        public string? HeaderTextColor       { get; init; }
        public string? RowAlternateColor     { get; init; }
        public string? BorderColor           { get; init; }
        public float?  CellPaddingMm         { get; init; }
    }
}