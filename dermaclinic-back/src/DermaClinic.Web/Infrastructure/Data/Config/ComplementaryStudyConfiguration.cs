using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Domain.UserAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class ComplementaryStudyConfiguration : IEntityTypeConfiguration<ComplementaryStudy>
{
    public void Configure(EntityTypeBuilder<ComplementaryStudy> builder)
    {
        builder.ToTable("ComplementaryStudy");
        builder.HasKey(s => s.Id);
        builder.Property(s => s.StudyType).HasConversion<string>().HasMaxLength(20);
        builder.Property(s => s.Name).IsRequired().HasMaxLength(300);
        builder.Property(s => s.Result).HasMaxLength(3000);
        builder.Property(s => s.AttachmentUrl).HasMaxLength(1000);
        builder.Property(s => s.Notes).HasMaxLength(500);

        builder.HasOne<User>()
               .WithMany()
               .HasForeignKey(s => s.CreatedByUserId)
               .OnDelete(DeleteBehavior.Restrict);
    }
}