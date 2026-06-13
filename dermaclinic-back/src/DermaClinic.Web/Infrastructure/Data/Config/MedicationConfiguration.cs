using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class MedicationConfiguration : IEntityTypeConfiguration<Medication>
{
    public void Configure(EntityTypeBuilder<Medication> builder)
    {
        builder.ToTable("Medication");
        builder.HasKey(m => m.Id);
        builder.HasIndex(m => m.GenericName);
        builder.Property(m => m.GenericName).IsRequired().HasMaxLength(200);
        builder.Property(m => m.CommercialName).HasMaxLength(200);
        builder.Property(m => m.Form).HasConversion<string>().HasMaxLength(20);
        builder.Property(m => m.DefaultConcentration).HasMaxLength(50);
        builder.Property(m => m.Notes).HasMaxLength(500);
        builder.Property(m => m.IsActive).HasDefaultValue(true);

        builder.HasMany(m => m.Ingredients)
               .WithOne(i => i.Medication)
               .HasForeignKey(i => i.MedicationId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}

public class MedicationIngredientConfiguration : IEntityTypeConfiguration<MedicationIngredient>
{
    public void Configure(EntityTypeBuilder<MedicationIngredient> builder)
    {
        builder.ToTable("MedicationIngredient");
        builder.HasKey(i => i.Id);
        builder.Property(i => i.ActiveSubstance).IsRequired().HasMaxLength(200);
        builder.Property(i => i.Concentration).HasMaxLength(50);
        builder.Property(i => i.Notes).HasMaxLength(200);
    }
}