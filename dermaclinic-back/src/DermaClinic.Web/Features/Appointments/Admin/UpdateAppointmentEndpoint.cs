using DermaClinic.Web.Domain.AppointmentAggregate;
using DermaClinic.Web.Domain.AppointmentAggregate.Specifications;
using DermaClinic.Web.Domain.Shared;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Appointments.Admin;

public sealed class UpdateAppointmentRequest
{
  public int               Id     { get; init; }
  public AppointmentStatus Status { get; init; }
  public string?           Notes  { get; init; }
}

/// <summary>PATCH /appointments/{id}. Admin or Doctor.</summary>
public sealed class UpdateAppointmentEndpoint(IRepository<AppointmentRequest> repo)
  : Endpoint<UpdateAppointmentRequest, Results<Ok<AppointmentDto>, NotFound>>
{
  public override void Configure()
  {
    Patch("/appointments/{id}");
    Roles("Admin", "Doctor");
    Tags("Appointments");
    Summary(s => { s.Summary = "Update appointment status and notes"; });
  }

  public override async Task<Results<Ok<AppointmentDto>, NotFound>>
    ExecuteAsync(UpdateAppointmentRequest req, CancellationToken ct)
  {
    var appointment = await repo.FirstOrDefaultAsync(new AppointmentByIdSpec(req.Id), ct);
    if (appointment is null) return TypedResults.NotFound();

    appointment.UpdateStatusAndNotes(req.Status, req.Notes);
    await repo.UpdateAsync(appointment, ct);
    await repo.SaveChangesAsync(ct);

    return TypedResults.Ok(AppointmentDto.From(appointment));
  }
}

public sealed class UpdateAppointmentValidator : Validator<UpdateAppointmentRequest>
{
  public UpdateAppointmentValidator()
  {
    RuleFor(x => x.Notes).MaximumLength(2000).When(x => x.Notes is not null);
  }
}
