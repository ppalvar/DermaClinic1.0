using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Domain.HomepageAggregate;

/// <summary>Partial update payload for a HomepageItem (all fields nullable = optional).</summary>
public sealed record ItemPatchPayload(
  bool?             IsPublished,
  int?              DisplayOrder,
  MultiLanguageText? Label,
  MultiLanguageText? Title,
  MultiLanguageText? Body,
  string?            ImageUrl,
  MultiLanguageText? ImageAlt,
  MultiLanguageText? CtaLabel,
  string?            CtaUrl,
  string?            CssVariant
);
