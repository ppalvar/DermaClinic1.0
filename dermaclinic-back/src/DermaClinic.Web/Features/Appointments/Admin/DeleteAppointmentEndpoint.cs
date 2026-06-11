using DermaClinic.Web.Domain.AppointmentAggregate;
using DermaClinic.Web.Domain.AppointmentAggregate.Specifications;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Appointments.Admin;

public sealed class DeleteAppointmentRequest { public int Id { get; init; } }

/// <summary>DELETE /appointments/{id}. Admin or Doctor.</summary>
public sealed class DeleteAppointmentEndpoint(IRepository<AppointmentRequest> repo)
  : Endpoint<DeleteAppointmentRequest, Results<NoContent, NotFound>>
{
  public override void Configure()
  {
    Delete("/appointments/{id}");
    Roles("Admin", "Doctor");
    Tags("Appointments");
    Summary(s => { s.Summary = "Permanently delete an appointment request"; });
  }

  public override async Task<Results<NoContent, NotFound>>
    ExecuteAsync(DeleteAppointmentRequest req, CancellationToken ct)
  {
    var appointment = await repo.FirstOrDefaultAsync(new AppointmentByIdSpec(req.Id), ct);
    if (appointment is null) return TypedResults.NotFound();

    await repo.DeleteAsync(appointment, ct);
    await repo.SaveChangesAsync(ct);
    return TypedResults.NoContent();
  }
}
