using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class ExaminationFindingConfiguration : IEntityTypeConfiguration<ExaminationFinding>
{
    public void Configure(EntityTypeBuilder<ExaminationFinding> builder)
    {
        builder.ToTable("ExaminationFinding");
        builder.HasKey(f => f.Id);
        builder.Property(f => f.BodyZone).HasConversion<string>().HasMaxLength(30);
        builder.Property(f => f.PrimaryLesion).HasConversion<string>().HasMaxLength(30);
        builder.Property(f => f.SecondaryLesion).HasConversion<string>().HasMaxLength(30);
        builder.Property(f => f.Distribution).HasConversion<string>().HasMaxLength(30);
        builder.Property(f => f.Color).HasMaxLength(100);
        builder.Property(f => f.Size).HasMaxLength(100);
        builder.Property(f => f.Morphology).HasMaxLength(100);
        builder.Property(f => f.Surface).HasMaxLength(100);
        builder.Property(f => f.Notes).HasMaxLength(1000);
    }
}