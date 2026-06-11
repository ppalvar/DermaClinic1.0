using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Domain.HomepageAggregate;

/// <summary>Input data for creating or updating a HomepageSection.</summary>
public sealed record SectionPayload(
  string            SectionType,
  string            AdminLabel,
  int               DisplayOrder,
  bool              IsPublished,
  MultiLanguageText Eyebrow,
  MultiLanguageText Title,
  MultiLanguageText Body,
  MultiLanguageText SecondaryBody,
  string?           ImageUrl,
  MultiLanguageText ImageAlt,
  MultiLanguageText PrimaryLabel,
  string?           PrimaryUrl,
  MultiLanguageText SecondaryLabel,
  string?           SecondaryUrl,
  string?           CssVariant
);
