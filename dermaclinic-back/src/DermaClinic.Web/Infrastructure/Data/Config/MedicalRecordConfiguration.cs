using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class MedicalRecordConfiguration : IEntityTypeConfiguration<MedicalRecord>
{
    public void Configure(EntityTypeBuilder<MedicalRecord> builder)
    {
        builder.ToTable("MedicalRecord");
        builder.HasKey(r => r.Id);
        builder.Property(r => r.EditedByUserId);
        builder.Property(r => r.PersonalPathologicalHistory).HasMaxLength(2000);
        builder.Property(r => r.FamilyDermatologicalHistory).HasMaxLength(2000);
        builder.Property(r => r.KnownAllergies).HasMaxLength(1000);
        builder.Property(r => r.CurrentMedications).HasMaxLength(1000);
        builder.Property(r => r.AdditionalNotes).HasMaxLength(500);

        builder.HasMany(r => r.Visits)
               .WithOne(v => v.MedicalRecord)
               .HasForeignKey(v => v.MedicalRecordId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}