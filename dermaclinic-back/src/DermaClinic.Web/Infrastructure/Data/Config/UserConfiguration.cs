using DermaClinic.Web.Domain.Shared;
using DermaClinic.Web.Domain.UserAggregate;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace DermaClinic.Web.Infrastructure.Data.Config;

public class UserConfiguration : IEntityTypeConfiguration<User>
{
  public void Configure(EntityTypeBuilder<User> builder)
  {
    builder.HasKey(u => u.Id);
    builder.HasIndex(u => u.Email).IsUnique();
    builder.Property(u => u.Role)
           .HasDefaultValue(Role.Doctor);
    builder.Property(u => u.IsActive).HasDefaultValue(true);
    builder.Property(u => u.FullName).HasMaxLength(200).IsRequired();
    builder.Property(u => u.Email).HasMaxLength(254).IsRequired();
    builder.Property(u => u.PasswordHash).HasMaxLength(100);
  }
}
