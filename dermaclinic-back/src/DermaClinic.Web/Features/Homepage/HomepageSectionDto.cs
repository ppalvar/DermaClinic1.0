using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Features.Homepage;

public sealed record MultiLangDto(string Es, string En, string Pt)
{
  public static MultiLangDto From(MultiLanguageText t) =>
    new(t.Get("es"), t.Get("en"), t.Get("pt"));
}

public sealed record HomepageItemDto(
  int         Id,
  string      ItemType,
  int         DisplayOrder,
  bool        IsPublished,
  MultiLangDto Label,
  MultiLangDto Title,
  MultiLangDto Body,
  string?     ImageUrl,
  MultiLangDto ImageAlt,
  MultiLangDto CtaLabel,
  string?     CtaUrl,
  string?     CssVariant);

public sealed record HomepageSectionDto(
  int                        Id,
  string                     SectionType,
  string                     AdminLabel,
  int                        DisplayOrder,
  bool                       IsPublished,
  MultiLangDto               Eyebrow,
  MultiLangDto               Title,
  MultiLangDto               Body,
  MultiLangDto               SecondaryBody,
  string?                    ImageUrl,
  MultiLangDto               ImageAlt,
  MultiLangDto               PrimaryLabel,
  string?                    PrimaryUrl,
  MultiLangDto               SecondaryLabel,
  string?                    SecondaryUrl,
  string?                    CssVariant,
  IReadOnlyList<HomepageItemDto> Items);
