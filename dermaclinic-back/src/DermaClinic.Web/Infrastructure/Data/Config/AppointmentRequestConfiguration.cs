using DermaClinic.Web.Domain.AppointmentAggregate;
using DermaClinic.Web.Domain.Shared;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class AppointmentRequestConfiguration : IEntityTypeConfiguration<AppointmentRequest>
{
  public void Configure(EntityTypeBuilder<AppointmentRequest> builder)
  {
    builder.HasKey(a => a.Id);
    builder.HasIndex(a => a.Email);
    builder.HasIndex(a => a.Status);
    builder.HasIndex(a => a.CreatedAt);
    builder.Property(a => a.Status)
           .HasDefaultValue(AppointmentStatus.Pending);
    builder.Property(a => a.FullName).HasMaxLength(200).IsRequired();
    builder.Property(a => a.Email).HasMaxLength(254).IsRequired();
    builder.Property(a => a.Phone).HasMaxLength(50);
    builder.Property(a => a.PreferredTimeSlot).HasMaxLength(20).IsRequired();
    builder.Property(a => a.ReasonForVisit).HasMaxLength(2000);
    builder.Property(a => a.ReferralSource).HasMaxLength(50);
    builder.Property(a => a.LanguagePreference).HasMaxLength(10);
    builder.Property(a => a.Notes).HasMaxLength(2000);
  }
}
