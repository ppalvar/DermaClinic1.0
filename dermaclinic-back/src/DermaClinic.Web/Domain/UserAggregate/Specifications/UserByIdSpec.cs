using DermaClinic.Web.Domain.UserAggregate;

namespace DermaClinic.Web.Domain.UserAggregate.Specifications;

/// <summary>Returns the single user with the given primary key.</summary>
public sealed class UserByIdSpec : SingleResultSpecification<User>
{
  public UserByIdSpec(int id) => Query.Where(u => u.Id == id);
}
