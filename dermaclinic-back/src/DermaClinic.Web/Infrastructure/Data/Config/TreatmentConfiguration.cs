using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Domain.UserAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class TreatmentConfiguration : IEntityTypeConfiguration<Treatment>
{
    public void Configure(EntityTypeBuilder<Treatment> builder)
    {
        builder.ToTable("Treatment");
        builder.HasKey(t => t.Id);
        builder.Property(t => t.FreeTextMedication).HasMaxLength(300);
        builder.Property(t => t.Dose).IsRequired().HasMaxLength(200);
        builder.Property(t => t.Frequency).IsRequired().HasMaxLength(200);
        builder.Property(t => t.Route).HasConversion<string>().HasMaxLength(20);
        builder.Property(t => t.Instructions).HasMaxLength(1000);

        builder.HasOne(t => t.Medication)
               .WithMany(m => m.Treatments)
               .HasForeignKey(t => t.MedicationId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne<User>()
               .WithMany()
               .HasForeignKey(t => t.CreatedByUserId)
               .OnDelete(DeleteBehavior.Restrict);
    }
}