using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.Users;

/// <summary>GET /users. Admin only.</summary>
public sealed class GetUsersEndpoint(AppDbContext db)
  : EndpointWithoutRequest<Ok<IReadOnlyList<UserDto>>>
{
  public override void Configure()
  {
    Get("/users");
    Roles("Admin");
    Tags("Users");
    Summary(s => { s.Summary = "List all users (Admin)"; });
  }

  public override async Task<Ok<IReadOnlyList<UserDto>>> ExecuteAsync(CancellationToken ct)
  {
    var users = await db.Set<User>().AsNoTracking().OrderBy(u => u.FullName).ToListAsync(ct);
    return TypedResults.Ok<IReadOnlyList<UserDto>>(users.Select(UserDto.From).ToList());
  }
}
