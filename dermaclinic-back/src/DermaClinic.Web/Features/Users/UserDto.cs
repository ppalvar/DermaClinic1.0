using DermaClinic.Web.Domain.UserAggregate;

namespace DermaClinic.Web.Features.Users;

public sealed record UserDto(
  int    Id,
  string FullName,
  string Email,
  string Role,
  bool   IsActive,
  DateTime CreatedAt)
{
  public static UserDto From(User u) =>
    new(u.Id, u.FullName, u.Email, u.Role.ToString(), u.IsActive, u.CreatedAt);
}
