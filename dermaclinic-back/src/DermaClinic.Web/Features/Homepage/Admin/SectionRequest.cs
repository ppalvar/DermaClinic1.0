using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Features.Homepage.Admin;

/// <summary>Shared request body for create / update section endpoints.</summary>
public class SectionRequest
{
  public string SectionType { get; init; } = string.Empty;
  public string AdminLabel { get; init; } = string.Empty;
  public int DisplayOrder { get; init; }
  public bool IsPublished { get; init; } = true;

  public MultiLangRequest Eyebrow { get; init; } = new();
  public MultiLangRequest Title { get; init; } = new();
  public MultiLangRequest Body { get; init; } = new();
  public MultiLangRequest SecondaryBody { get; init; } = new();
  public string? ImageUrl { get; init; }
  public MultiLangRequest ImageAlt { get; init; } = new();
  public MultiLangRequest PrimaryLabel { get; init; } = new();
  public string? PrimaryUrl { get; init; }
  public MultiLangRequest SecondaryLabel { get; init; } = new();
  public string? SecondaryUrl { get; init; }
  public string? CssVariant { get; init; }

  public SectionPayload ToPayload() => new(
    SectionType: SectionType,
    AdminLabel: AdminLabel,
    DisplayOrder: DisplayOrder,
    IsPublished: IsPublished,
    Eyebrow: Eyebrow.ToMultiLang(),
    Title: Title.ToMultiLang(),
    Body: Body.ToMultiLang(),
    SecondaryBody: SecondaryBody.ToMultiLang(),
    ImageUrl: ImageUrl,
    ImageAlt: ImageAlt.ToMultiLang(),
    PrimaryLabel: PrimaryLabel.ToMultiLang(),
    PrimaryUrl: PrimaryUrl,
    SecondaryLabel: SecondaryLabel.ToMultiLang(),
    SecondaryUrl: SecondaryUrl,
    CssVariant: CssVariant);
}

public sealed class MultiLangRequest
{
  public string Es { get; init; } = string.Empty;
  public string En { get; init; } = string.Empty;
  public string Pt { get; init; } = string.Empty;

  public MultiLanguageText ToMultiLang() => MultiLanguageText.From(Es, En, Pt);
}
