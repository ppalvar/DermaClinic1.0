using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Domain.UserAggregate.Specifications;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Users;

public sealed class DeleteUserRequest { public int Id { get; init; } }

/// <summary>DELETE /users/{id}. Admin only.</summary>
public sealed class DeleteUserEndpoint(IRepository<User> repo)
  : Endpoint<DeleteUserRequest, Results<NoContent, NotFound>>
{
  public override void Configure()
  {
    Delete("/users/{id}");
    Roles("Admin");
    Tags("Users");
    Summary(s => { s.Summary = "Permanently delete a user (Admin)"; });
  }

  public override async Task<Results<NoContent, NotFound>>
    ExecuteAsync(DeleteUserRequest req, CancellationToken ct)
  {
    var user = await repo.FirstOrDefaultAsync(new UserByIdSpec(req.Id), ct);
    if (user is null) return TypedResults.NotFound();

    await repo.DeleteAsync(user, ct);
    await repo.SaveChangesAsync(ct);
    return TypedResults.NoContent();
  }
}
