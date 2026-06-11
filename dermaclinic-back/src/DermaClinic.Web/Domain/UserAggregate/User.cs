using System.ComponentModel.DataAnnotations;
using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Domain.UserAggregate;

/// <summary>Back-office user (Admin, Doctor, ...).</summary>
public class User : EntityBase, IAggregateRoot
{
  [Required, MaxLength(200)]
  public string FullName { get; private set; } = string.Empty;

  [Required, MaxLength(254)]
  public string Email { get; private set; } = string.Empty;

  public Role Role { get; private set; } = Role.Doctor;

  public bool IsActive { get; private set; } = true;

  public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;

  /// <summary>BCrypt hash â€“ never exposed in DTOs.</summary>
  [MaxLength(100)]
  public string? PasswordHash { get; private set; }

  //  EF Core requires a parameterless ctor 
  private User() { }

  //  Factory 

  /// <summary>Creates a new user with a hashed password.</summary>
  public static User Create(string fullName, string email, Role role, string passwordHash)
  {
    return new User
    {
      FullName     = fullName.Trim(),
      Email        = email.Trim().ToLowerInvariant(),
      Role         = role,
      IsActive     = true,
      PasswordHash = passwordHash,
      CreatedAt    = DateTime.UtcNow
    };
  }

  //  Mutators 

  public void UpdateProfile(string fullName, string email, Role role)
  {
    FullName = fullName.Trim();
    Email    = email.Trim().ToLowerInvariant();
    Role     = role;
  }

  public void ToggleActive() => IsActive = !IsActive;
}
