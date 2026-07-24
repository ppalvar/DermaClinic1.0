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
        builder.Property(s => s.AttachmentUrls)
               .HasConversion(
                   v => System.Text.Json.JsonSerializer.Serialize(v, (System.Text.Json.JsonSerializerOptions?)null),
                   v => System.Text.Json.JsonSerializer.Deserialize<List<string>>(v, (System.Text.Json.JsonSerializerOptions?)null) ?? new List<string>())
               .HasColumnType("text")
               .HasDefaultValueSql("'[]'");
        builder.Property(s => s.Notes).HasMaxLength(500);

        builder.HasOne<User>()
               .WithMany()
               .HasForeignKey(s => s.CreatedByUserId)
               .OnDelete(DeleteBehavior.Restrict);
    }
}