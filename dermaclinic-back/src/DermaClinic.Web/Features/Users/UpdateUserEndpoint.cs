using DermaClinic.Web.Domain.Shared;
using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Domain.UserAggregate.Specifications;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Users;

public sealed class UpdateUserRequest
{
  public int    Id       { get; init; }
  public string FullName { get; init; } = string.Empty;
  public string Email    { get; init; } = string.Empty;
  public Role   Role     { get; init; }
}

/// <summary>PUT /users/{id}. Admin only.</summary>
public sealed class UpdateUserEndpoint(IRepository<User> repo)
  : Endpoint<UpdateUserRequest, Results<Ok<UserDto>, NotFound, ValidationProblem>>
{
  public override void Configure()
  {
    Put("/users/{id}");
    Roles("Admin");
    Tags("Users");
    Summary(s => { s.Summary = "Update user name, email, or role (Admin)"; });
  }

  public override async Task<Results<Ok<UserDto>, NotFound, ValidationProblem>>
    ExecuteAsync(UpdateUserRequest req, CancellationToken ct)
  {
    var user = await repo.FirstOrDefaultAsync(new UserByIdSpec(req.Id), ct);
    if (user is null) return TypedResults.NotFound();

    user.UpdateProfile(req.FullName, req.Email, req.Role);
    await repo.UpdateAsync(user, ct);
    await repo.SaveChangesAsync(ct);

    return TypedResults.Ok(UserDto.From(user));
  }
}

public sealed class UpdateUserValidator : Validator<UpdateUserRequest>
{
  public UpdateUserValidator()
  {
    RuleFor(x => x.FullName).NotEmpty().MaximumLength(200);
    RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(254);
    RuleFor(x => x.Role).IsInEnum();
  }
}
