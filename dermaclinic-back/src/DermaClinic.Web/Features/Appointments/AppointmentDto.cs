using DermaClinic.Web.Domain.AppointmentAggregate;

namespace DermaClinic.Web.Features.Appointments;

public sealed record AppointmentDto(
  int      Id,
  string   FullName,
  string   Email,
  string?  Phone,
  DateOnly PreferredDate,
  string   PreferredTimeSlot,
  string?  ReasonForVisit,
  string?  ReferralSource,
  string?  LanguagePreference,
  string   Status,
  DateTime CreatedAt,
  string?  Notes)
{
  public static AppointmentDto From(AppointmentRequest a) => new(
    Id                : a.Id,
    FullName          : a.FullName,
    Email             : a.Email,
    Phone             : a.Phone,
    PreferredDate     : a.PreferredDate,
    PreferredTimeSlot : a.PreferredTimeSlot,
    ReasonForVisit    : a.ReasonForVisit,
    ReferralSource    : a.ReferralSource,
    LanguagePreference: a.LanguagePreference,
    Status            : a.Status.ToString(),
    CreatedAt         : a.CreatedAt,
    Notes             : a.Notes);
}
