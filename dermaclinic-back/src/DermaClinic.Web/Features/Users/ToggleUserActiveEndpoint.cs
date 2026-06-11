using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Domain.UserAggregate.Specifications;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Users;

public sealed class ToggleUserActiveRequest { public int Id { get; init; } }

/// <summary>PATCH /users/{id}/toggle-active â€“ flips IsActive. Admin only.</summary>
public sealed class ToggleUserActiveEndpoint(IRepository<User> repo)
  : Endpoint<ToggleUserActiveRequest, Results<Ok<UserDto>, NotFound>>
{
  public override void Configure()
  {
    Patch("/users/{id}/toggle-active");
    Roles("Admin");
    Tags("Users");
    Summary(s => { s.Summary = "Toggle a user's active status (Admin)"; });
  }

  public override async Task<Results<Ok<UserDto>, NotFound>>
    ExecuteAsync(ToggleUserActiveRequest req, CancellationToken ct)
  {
    var user = await repo.FirstOrDefaultAsync(new UserByIdSpec(req.Id), ct);
    if (user is null) return TypedResults.NotFound();

    user.ToggleActive();
    await repo.UpdateAsync(user, ct);
    await repo.SaveChangesAsync(ct);

    return TypedResults.Ok(UserDto.From(user));
  }
}
