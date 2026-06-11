namespace DermaClinic.Web.Domain.Shared;

/// <summary>Lifecycle states of an appointment request.</summary>
public enum AppointmentStatus
{
  Pending   = 0,
  Confirmed = 1,
  Completed = 2,
  Cancelled = 3
}
