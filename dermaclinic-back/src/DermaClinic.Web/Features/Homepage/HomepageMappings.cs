using DermaClinic.Web.Domain.HomepageAggregate;

namespace DermaClinic.Web.Features.Homepage;

public static class HomepageMappings
{
  public static HomepageSectionDto ToDto(this HomepageSection s) =>
    new(
      Id            : s.Id,
      SectionType   : s.SectionType,
      AdminLabel    : s.AdminLabel,
      DisplayOrder  : s.DisplayOrder,
      IsPublished   : s.IsPublished,
      Eyebrow       : MultiLangDto.From(s.Eyebrow),
      Title         : MultiLangDto.From(s.Title),
      Body          : MultiLangDto.From(s.Body),
      SecondaryBody : MultiLangDto.From(s.SecondaryBody),
      ImageUrl      : s.ImageUrl,
      ImageAlt      : MultiLangDto.From(s.ImageAlt),
      PrimaryLabel  : MultiLangDto.From(s.PrimaryLabel),
      PrimaryUrl    : s.PrimaryUrl,
      SecondaryLabel: MultiLangDto.From(s.SecondaryLabel),
      SecondaryUrl  : s.SecondaryUrl,
      CssVariant    : s.CssVariant,
      Items         : s.Items.Select(i => i.ToDto()).ToList());

  public static HomepageItemDto ToDto(this HomepageItem i) =>
    new(
      Id           : i.Id,
      ItemType     : i.ItemType,
      DisplayOrder : i.DisplayOrder,
      IsPublished  : i.IsPublished,
      Label        : MultiLangDto.From(i.Label),
      Title        : MultiLangDto.From(i.Title),
      Body         : MultiLangDto.From(i.Body),
      ImageUrl     : i.ImageUrl,
      ImageAlt     : MultiLangDto.From(i.ImageAlt),
      CtaLabel     : MultiLangDto.From(i.CtaLabel),
      CtaUrl       : i.CtaUrl,
      CssVariant   : i.CssVariant);
}
