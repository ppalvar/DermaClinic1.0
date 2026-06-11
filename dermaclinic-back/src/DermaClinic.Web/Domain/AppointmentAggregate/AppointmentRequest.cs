using System.ComponentModel.DataAnnotations;
using DermaClinic.Web.Domain.Shared;

namespace DermaClinic.Web.Domain.AppointmentAggregate;

/// <summary>An appointment request submitted via the public website.</summary>
public class AppointmentRequest : EntityBase, IAggregateRoot
{
  [Required, MaxLength(200)]
  public string FullName { get; private set; } = string.Empty;

  [Required, MaxLength(254)]
  public string Email { get; private set; } = string.Empty;

  [MaxLength(50)]
  public string? Phone { get; private set; }

  public DateOnly PreferredDate { get; private set; }

  [Required, MaxLength(20)]
  public string PreferredTimeSlot { get; private set; } = string.Empty;

  [MaxLength(2000)]
  public string? ReasonForVisit { get; private set; }

  [MaxLength(50)]
  public string? ReferralSource { get; private set; }

  [MaxLength(10)]
  public string? LanguagePreference { get; private set; }

  public AppointmentStatus Status { get; private set; } = AppointmentStatus.Pending;

  public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;

  [MaxLength(2000)]
  public string? Notes { get; private set; }

  //  EF Core 
  private AppointmentRequest() { }

  //  Factory 

  public static AppointmentRequest Create(
    string fullName,
    string email,
    string preferredTimeSlot,
    DateOnly preferredDate,
    string? phone               = null,
    string? reasonForVisit      = null,
    string? referralSource      = null,
    string? languagePreference  = null)
  {
    return new AppointmentRequest
    {
      FullName            = fullName.Trim(),
      Email               = email.Trim().ToLowerInvariant(),
      Phone               = phone?.Trim(),
      PreferredDate       = preferredDate,
      PreferredTimeSlot   = preferredTimeSlot.Trim(),
      ReasonForVisit      = reasonForVisit?.Trim(),
      ReferralSource      = referralSource?.Trim(),
      LanguagePreference  = languagePreference?.Trim(),
      Status              = AppointmentStatus.Pending,
      CreatedAt           = DateTime.UtcNow
    };
  }

  //  Mutators 

  public void UpdateStatusAndNotes(AppointmentStatus status, string? notes)
  {
    Status = status;
    Notes  = notes?.Trim();
  }
}
