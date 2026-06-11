using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.Shared;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class HomepageItemConfiguration : IEntityTypeConfiguration<HomepageItem>
{
  public void Configure(EntityTypeBuilder<HomepageItem> builder)
  {
    builder.HasKey(i => i.Id);
    builder.HasIndex(i => new { i.HomepageSectionId, i.DisplayOrder });
    builder.Property(i => i.ItemType).HasMaxLength(40).HasDefaultValue("Card");
    builder.Property(i => i.IsPublished).HasDefaultValue(true);
    builder.Property(i => i.ImageUrl).HasMaxLength(1000);
    builder.Property(i => i.CtaUrl).HasMaxLength(1000);
    builder.Property(i => i.CssVariant).HasMaxLength(80);
  }
}
