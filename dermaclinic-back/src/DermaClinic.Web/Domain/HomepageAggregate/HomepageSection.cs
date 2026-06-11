using System.ComponentModel.DataAnnotations;
using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Domain.HomepageAggregate;

/// <summary>A homepage content section (Hero, Welcome, Cards, ...).</summary>
public class HomepageSection : EntityBase, IAggregateRoot
{
  [Required, MaxLength(40)]
  public string SectionType { get; private set; } = "Content";

  [Required, MaxLength(160)]
  public string AdminLabel { get; private set; } = string.Empty;

  public int DisplayOrder { get; private set; }
  public bool IsPublished { get; private set; } = true;

  //  Multi-language content fields 
  public MultiLanguageText Eyebrow       { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText Title         { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText Body          { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText SecondaryBody { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText ImageAlt      { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText PrimaryLabel  { get; private set; } = MultiLanguageText.Empty;
  public MultiLanguageText SecondaryLabel{ get; private set; } = MultiLanguageText.Empty;

  [MaxLength(1000)]
  public string? ImageUrl      { get; private set; }
  [MaxLength(1000)]
  public string? PrimaryUrl    { get; private set; }
  [MaxLength(1000)]
  public string? SecondaryUrl  { get; private set; }
  [MaxLength(80)]
  public string? CssVariant    { get; private set; }

  public DateTime CreatedAt  { get; private set; } = DateTime.UtcNow;
  public DateTime? UpdatedAt { get; private set; }

  private readonly List<HomepageItem> _items = [];
  public IReadOnlyList<HomepageItem> Items => _items.AsReadOnly();

  //  EF Core 
  private HomepageSection() { }

  //  Factory 

  public static HomepageSection Create(SectionPayload p) =>
    new()
    {
      SectionType     = p.SectionType.Trim(),
      AdminLabel      = p.AdminLabel.Trim(),
      DisplayOrder    = p.DisplayOrder,
      IsPublished     = p.IsPublished,
      Eyebrow         = p.Eyebrow,
      Title           = p.Title,
      Body            = p.Body,
      SecondaryBody   = p.SecondaryBody,
      ImageUrl        = p.ImageUrl?.Trim(),
      ImageAlt        = p.ImageAlt,
      PrimaryLabel    = p.PrimaryLabel,
      PrimaryUrl      = p.PrimaryUrl?.Trim(),
      SecondaryLabel  = p.SecondaryLabel,
      SecondaryUrl    = p.SecondaryUrl?.Trim(),
      CssVariant      = p.CssVariant?.Trim(),
      CreatedAt       = DateTime.UtcNow
    };

  //  Mutators 

  public void Update(SectionPayload p)
  {
    SectionType     = p.SectionType.Trim();
    AdminLabel      = p.AdminLabel.Trim();
    DisplayOrder    = p.DisplayOrder;
    IsPublished     = p.IsPublished;
    Eyebrow         = p.Eyebrow;
    Title           = p.Title;
    Body            = p.Body;
    SecondaryBody   = p.SecondaryBody;
    ImageUrl        = p.ImageUrl?.Trim();
    ImageAlt        = p.ImageAlt;
    PrimaryLabel    = p.PrimaryLabel;
    PrimaryUrl      = p.PrimaryUrl?.Trim();
    SecondaryLabel  = p.SecondaryLabel;
    SecondaryUrl    = p.SecondaryUrl?.Trim();
    CssVariant      = p.CssVariant?.Trim();
    UpdatedAt       = DateTime.UtcNow;
  }

  public HomepageItem AddItem(ItemPayload p)
  {
    var item = HomepageItem.Create(Id, p);
    _items.Add(item);
    return item;
  }
}
