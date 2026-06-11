using DermaClinic.Web.Domain.AppointmentAggregate;
using DermaClinic.Web.Domain.Shared;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Appointments.Public;

//  Request 

public sealed class CreateAppointmentRequest
{
  public string  FullName           { get; init; } = string.Empty;
  public string  Email              { get; init; } = string.Empty;
  public string? Phone              { get; init; }
  public DateOnly PreferredDate     { get; init; }
  public string  PreferredTimeSlot  { get; init; } = string.Empty;
  public string? ReasonForVisit     { get; init; }
  public string? ReferralSource     { get; init; }
  public string? LanguagePreference { get; init; }
}

//  Endpoint 

/// <summary>POST /appointments â€“ public form submission.</summary>
public sealed class CreateAppointmentEndpoint(IRepository<AppointmentRequest> repo)
  : Endpoint<CreateAppointmentRequest, Results<Created<AppointmentDto>, ValidationProblem>>
{
  public override void Configure()
  {
    Post("/appointments");
    AllowAnonymous();
    Tags("Appointments");
    Summary(s =>
    {
      s.Summary    = "Submit an appointment request (public)";
      s.Responses[201] = "Appointment created";
      s.Responses[400] = "Validation error";
    });
  }

  public override async Task<Results<Created<AppointmentDto>, ValidationProblem>>
    ExecuteAsync(CreateAppointmentRequest req, CancellationToken ct)
  {
    var appointment = AppointmentRequest.Create(
      req.FullName,
      req.Email,
      req.PreferredTimeSlot,
      req.PreferredDate,
      req.Phone,
      req.ReasonForVisit,
      req.ReferralSource,
      req.LanguagePreference);

    await repo.AddAsync(appointment, ct);
    await repo.SaveChangesAsync(ct);

    return TypedResults.Created(
      $"/appointments/{appointment.Id}",
      AppointmentDto.From(appointment));
  }
}

//  Validator 

public sealed class CreateAppointmentValidator : Validator<CreateAppointmentRequest>
{
  public CreateAppointmentValidator()
  {
    RuleFor(x => x.FullName).NotEmpty().MaximumLength(200);
    RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(254);
    RuleFor(x => x.PreferredTimeSlot).NotEmpty().MaximumLength(20);
    RuleFor(x => x.PreferredDate).GreaterThan(DateOnly.FromDateTime(DateTime.UtcNow.AddDays(-1)));
    RuleFor(x => x.Phone).MaximumLength(50).When(x => x.Phone is not null);
    RuleFor(x => x.ReasonForVisit).MaximumLength(2000).When(x => x.ReasonForVisit is not null);
    RuleFor(x => x.ReferralSource).MaximumLength(50).When(x => x.ReferralSource is not null);
    RuleFor(x => x.LanguagePreference).MaximumLength(10).When(x => x.LanguagePreference is not null);
  }
}
