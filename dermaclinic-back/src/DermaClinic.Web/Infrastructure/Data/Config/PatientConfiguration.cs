using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class PatientConfiguration : IEntityTypeConfiguration<Patient>
{
    public void Configure(EntityTypeBuilder<Patient> builder)
    {
        builder.ToTable("Patient");
        builder.HasKey(p => p.Id);
        builder.Property(p => p.EditedByUserId);
        builder.HasIndex(p => p.PatientCode).IsUnique();
        builder.Property(p => p.PatientCode).IsRequired().HasMaxLength(12);
        builder.HasIndex(p => p.DocumentNumber).IsUnique();
        builder.HasIndex(p => p.FullName);
        builder.Property(p => p.DocumentNumber).IsRequired().HasMaxLength(20);
        builder.Property(p => p.DocumentType).HasConversion<string>().HasMaxLength(20);
        builder.Property(p => p.FullName).IsRequired().HasMaxLength(200);
        builder.Property(p => p.BiologicalSex).HasConversion<string>().HasMaxLength(10);
        builder.Property(p => p.SkinPhototype).HasConversion<string>().HasMaxLength(10);
        builder.Property(p => p.Email).HasMaxLength(254);
        builder.Property(p => p.Phone).HasMaxLength(50);
        builder.Property(p => p.Address).HasMaxLength(300);
        builder.Property(p => p.Occupation).HasMaxLength(100);
        builder.Property(p => p.ReferredBy).HasMaxLength(300);

        builder.HasOne(p => p.MedicalRecord)
               .WithOne(r => r.Patient)
               .HasForeignKey<MedicalRecord>(r => r.PatientId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}