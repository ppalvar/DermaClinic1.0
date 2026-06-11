using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Domain.HomepageAggregate;

/// <summary>Input data for creating a HomepageItem.</summary>
public sealed record ItemPayload(
  string            ItemType,
  int               DisplayOrder,
  bool              IsPublished,
  MultiLanguageText Label,
  MultiLanguageText Title,
  MultiLanguageText Body,
  string?           ImageUrl,
  MultiLanguageText ImageAlt,
  MultiLanguageText CtaLabel,
  string?           CtaUrl,
  string?           CssVariant
);
