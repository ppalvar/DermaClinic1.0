using System.ComponentModel.DataAnnotations;
using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Domain.HomepageAggregate;

/// <summary>A child item inside a HomepageSection (card, stat, gallery image, ...).</summary>
public class HomepageItem : EntityBase
{
  public int HomepageSectionId { get; private set; }

  [Required, MaxLength(40)]
  public string ItemType { get; private set; } = "Card";

  public int  DisplayOrder { get; private set; }
  public bool IsPublished  { get; private set; } = true;

  public MultiLanguageText Label    { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText Title    { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText Body     { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText ImageAlt { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText CtaLabel { get; private set; } = MultiLanguageText.Empty;

  [MaxLength(1000)]
  public string? ImageUrl  { get; private set; }
  [MaxLength(1000)]
  public string? CtaUrl    { get; private set; }
  [MaxLength(80)]
  public string? CssVariant { get; private set; }

  // Navigation â€“ EF Core only
  public HomepageSection? HomepageSection { get; private set; }

  private HomepageItem() { }

  internal static HomepageItem Create(int sectionId, ItemPayload p) =>
    new()
    {
      HomepageSectionId = sectionId,
      ItemType          = p.ItemType.Trim(),
      DisplayOrder      = p.DisplayOrder,
      IsPublished       = p.IsPublished,
      Label             = p.Label,
      Title             = p.Title,
      Body              = p.Body,
      ImageUrl          = p.ImageUrl?.Trim(),
      ImageAlt          = p.ImageAlt,
      CtaLabel          = p.CtaLabel,
      CtaUrl            = p.CtaUrl?.Trim(),
      CssVariant        = p.CssVariant?.Trim()
    };

  public void Patch(ItemPatchPayload p)
  {
    IsPublished  = p.IsPublished  ?? IsPublished;
    DisplayOrder = p.DisplayOrder ?? DisplayOrder;
    if (p.Label    is not null) Label    = p.Label;
    if (p.Title    is not null) Title    = p.Title;
    if (p.Body     is not null) Body     = p.Body;
    if (p.ImageUrl is not null) ImageUrl = p.ImageUrl.Trim();
    if (p.ImageAlt is not null) ImageAlt = p.ImageAlt;
    if (p.CtaLabel is not null) CtaLabel = p.CtaLabel;
    if (p.CtaUrl   is not null) CtaUrl   = p.CtaUrl.Trim();
    if (p.CssVariant is not null) CssVariant = p.CssVariant.Trim();
  }
}
