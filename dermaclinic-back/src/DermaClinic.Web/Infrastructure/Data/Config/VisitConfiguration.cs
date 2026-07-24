using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Domain.UserAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class VisitConfiguration : IEntityTypeConfiguration<Visit>
{
    public void Configure(EntityTypeBuilder<Visit> builder)
    {
        builder.ToTable("Visit");
        builder.HasKey(v => v.Id);
        builder.HasIndex(v => v.VisitDate);
        builder.HasIndex(v => new { v.MedicalRecordId, v.VisitDate });
        builder.Property(v => v.VisitType).HasConversion<string>().HasMaxLength(30);
        builder.Property(v => v.ChiefComplaint).IsRequired().HasMaxLength(1000);
        builder.Property(v => v.SymptomDuration).HasMaxLength(500);
        builder.Property(v => v.EvolutionNotes).HasMaxLength(2000);
        builder.Property(v => v.GeneralExamination).HasMaxLength(2000);
        builder.Property(v => v.DermoscopicFindings).HasMaxLength(2000);
        builder.Property(v => v.AssessmentAndPlan).HasMaxLength(3000);
        builder.Property(v => v.NextConsultationDate).HasColumnType("date");

        builder.HasOne(v => v.MedicalRecord)
               .WithMany(r => r.Visits)
               .HasForeignKey(v => v.MedicalRecordId)
               .OnDelete(DeleteBehavior.Cascade);

        builder.HasOne<User>()
               .WithMany()
               .HasForeignKey(v => v.AttendingDoctorId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne<User>()
               .WithMany()
               .HasForeignKey(v => v.CreatedByUserId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasMany(v => v.Findings)
               .WithOne(f => f.Visit)
               .HasForeignKey(f => f.VisitId)
               .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(v => v.Diagnoses)
               .WithOne(d => d.Visit)
               .HasForeignKey(d => d.VisitId)
               .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(v => v.Treatments)
               .WithOne(t => t.Visit)
               .HasForeignKey(t => t.VisitId)
               .OnDelete(DeleteBehavior.Cascade);

        builder.HasMany(v => v.Studies)
               .WithOne(s => s.Visit)
               .HasForeignKey(s => s.VisitId)
               .OnDelete(DeleteBehavior.Cascade);
    }
}