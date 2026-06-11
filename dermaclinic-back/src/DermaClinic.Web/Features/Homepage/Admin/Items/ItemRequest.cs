using DermaClinic.Web.Domain.HomepageAggregate;

namespace DermaClinic.Web.Features.Homepage.Admin.Items;

public class ItemRequest
{
  public string ItemType { get; init; } = "Card";
  public int DisplayOrder { get; init; }
  public bool IsPublished { get; init; } = true;
  public MultiLangRequest Label { get; init; } = new();
  public MultiLangRequest Title { get; init; } = new();
  public MultiLangRequest Body { get; init; } = new();
  public string? ImageUrl { get; init; }
  public MultiLangRequest ImageAlt { get; init; } = new();
  public MultiLangRequest CtaLabel { get; init; } = new();
  public string? CtaUrl { get; init; }
  public string? CssVariant { get; init; }

  public ItemPayload ToPayload() => new(
    ItemType: ItemType,
    DisplayOrder: DisplayOrder,
    IsPublished: IsPublished,
    Label: Label.ToMultiLang(),
    Title: Title.ToMultiLang(),
    Body: Body.ToMultiLang(),
    ImageUrl: ImageUrl,
    ImageAlt: ImageAlt.ToMultiLang(),
    CtaLabel: CtaLabel.ToMultiLang(),
    CtaUrl: CtaUrl,
    CssVariant: CssVariant);
}
