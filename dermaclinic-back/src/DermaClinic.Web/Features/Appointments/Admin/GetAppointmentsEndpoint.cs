using DermaClinic.Web.Domain.AppointmentAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.Appointments.Admin;

/// <summary>GET /appointments â€“ returns all requests ordered by createdAt desc. Admin or Doctor.</summary>
public sealed class GetAppointmentsEndpoint(AppDbContext db)
  : EndpointWithoutRequest<Ok<IReadOnlyList<AppointmentDto>>>
{
  public override void Configure()
  {
    Get("/appointments");
    Roles("Admin", "Doctor");
    Tags("Appointments");
    Summary(s => { s.Summary = "List all appointment requests (Admin / Doctor)"; });
  }

  public override async Task<Ok<IReadOnlyList<AppointmentDto>>>
    ExecuteAsync(CancellationToken ct)
  {
    var list = await db.Set<AppointmentRequest>()
      .AsNoTracking()
      .OrderByDescending(a => a.CreatedAt)
      .ToListAsync(ct);

    return TypedResults.Ok<IReadOnlyList<AppointmentDto>>(
      list.Select(AppointmentDto.From).ToList());
  }
}
