using DermaClinic.Web.Domain.UserAggregate;

namespace DermaClinic.Web.Domain.UserAggregate.Specifications;

/// <summary>Returns the single active user with a matching e-mail (case-insensitive).</summary>
public sealed class UserByEmailSpec : SingleResultSpecification<User>
{
  public UserByEmailSpec(string email)
    => Query.Where(u => u.Email == email.ToLowerInvariant() && u.IsActive);
}
