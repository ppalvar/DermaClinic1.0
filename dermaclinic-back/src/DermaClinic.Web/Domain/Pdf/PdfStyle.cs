using QuestPDF.Infrastructure;

namespace DermaClinic.Web.Domain.Pdf;

public sealed record PdfPageStyle
{
    public string Size           { get; init; } = "A4";
    public string Orientation    { get; init; } = "Portrait";
    public float  MarginTopMm    { get; init; } = 20f;
    public float  MarginBottomMm { get; init; } = 20f;
    public float  MarginLeftMm   { get; init; } = 15f;
    public float  MarginRightMm  { get; init; } = 15f;
    public string BackgroundColor{ get; init; } = "#FFFFFF";
}

public sealed record PdfTextStyle
{
    public float BodySize    { get; init; } = 10f;
    public float CaptionSize { get; init; } = 8f;
    public float H1Size      { get; init; } = 20f;
    public float H2Size      { get; init; } = 16f;
    public float H3Size      { get; init; } = 13f;
    public float LineHeight  { get; init; } = 1.4f;
}

public sealed record PdfTableStyle
{
    public string HeaderBackgroundColor { get; init; } = "#1A3C6E";
    public string HeaderTextColor       { get; init; } = "#FFFFFF";
    public string RowAlternateColor     { get; init; } = "#F3F6FB";
    public string BorderColor           { get; init; } = "#D1D5DB";
    public float  CellPaddingMm         { get; init; } = 3f;
}

public sealed record PdfStyle
{
    public string       LayoutName    { get; init; } = "default";
    public PdfPageStyle  Page         { get; init; } = new();
    public PdfTextStyle  Text         { get; init; } = new();
    public PdfTableStyle Table        { get; init; } = new();
    public string FontDefault  { get; init; } = "Helvetica";
    public string FontHeading  { get; init; } = "Helvetica";
    public string FontMono     { get; init; } = "Courier";
    public string ColorPrimary   { get; init; } = "#1A3C6E";
    public string ColorSecondary { get; init; } = "#4A90D9";
    public string ColorAccent    { get; init; } = "#E8F0FB";
    public string ColorText      { get; init; } = "#1A1A1A";
    public string ColorMuted     { get; init; } = "#6B7280";
    public string ColorBorder    { get; init; } = "#D1D5DB";

    public static PdfStyle Default { get; } = new();
}