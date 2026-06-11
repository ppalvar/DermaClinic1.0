using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.Shared;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class HomepageSectionConfiguration : IEntityTypeConfiguration<HomepageSection>
{
  public void Configure(EntityTypeBuilder<HomepageSection> builder)
  {
    builder.HasKey(s => s.Id);
    builder.HasIndex(s => s.DisplayOrder);
    builder.HasIndex(s => s.IsPublished);
    builder.Property(s => s.SectionType).HasMaxLength(40).HasDefaultValue("Content");
    builder.Property(s => s.AdminLabel).HasMaxLength(160).IsRequired();
    builder.Property(s => s.IsPublished).HasDefaultValue(true);
    builder.Property(s => s.ImageUrl).HasMaxLength(1000);
    builder.Property(s => s.PrimaryUrl).HasMaxLength(1000);
    builder.Property(s => s.SecondaryUrl).HasMaxLength(1000);
    builder.Property(s => s.CssVariant).HasMaxLength(80);

    builder.HasMany(s => s.Items)
           .WithOne(i => i.HomepageSection)
           .HasForeignKey(i => i.HomepageSectionId)
           .OnDelete(DeleteBehavior.Cascade);
  }
}
