using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Domain.UserAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class VisitDiagnosisConfiguration : IEntityTypeConfiguration<VisitDiagnosis>
{
    public void Configure(EntityTypeBuilder<VisitDiagnosis> builder)
    {
        builder.ToTable("VisitDiagnosis");
        builder.HasKey(d => d.Id);
        builder.Property(d => d.DiagnosisType).HasConversion<string>().HasMaxLength(20);
        builder.Property(d => d.Notes).HasMaxLength(1000);

        builder.HasOne(d => d.DiagnosisCatalog)
               .WithMany()
               .HasForeignKey(d => d.DiagnosisCatalogId)
               .OnDelete(DeleteBehavior.Restrict);

        builder.HasOne<User>()
               .WithMany()
               .HasForeignKey(d => d.CreatedByUserId)
               .OnDelete(DeleteBehavior.Restrict);
    }
}