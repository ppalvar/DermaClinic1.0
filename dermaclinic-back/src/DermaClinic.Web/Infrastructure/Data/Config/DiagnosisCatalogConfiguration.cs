using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class DiagnosisCatalogConfiguration : IEntityTypeConfiguration<DiagnosisCatalog>
{
    public void Configure(EntityTypeBuilder<DiagnosisCatalog> builder)
    {
        builder.ToTable("DiagnosisCatalog");
        builder.HasKey(d => d.Id);
        builder.HasIndex(d => d.IcdCode);
        builder.HasIndex(d => d.Name);
        builder.Property(d => d.Name).IsRequired().HasMaxLength(300);
        builder.Property(d => d.IcdCode).HasMaxLength(10);
        builder.Property(d => d.Category).HasConversion<string>().HasMaxLength(30);
        builder.Property(d => d.Description).HasMaxLength(500);
        builder.Property(d => d.IsActive).HasDefaultValue(true);
    }
}