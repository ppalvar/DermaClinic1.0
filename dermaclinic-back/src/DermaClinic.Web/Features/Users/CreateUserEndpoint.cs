using DermaClinic.Web.Domain.Shared;
using DermaClinic.Web.Domain.UserAggregate;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Users;

public sealed class CreateUserRequest
{
  public string FullName { get; init; } = string.Empty;
  public string Email { get; init; } = string.Empty;
  public Role Role { get; init; } = Role.Doctor;
}

/// <summary>POST /users â€“ creates a user with an auto-generated temporary password. Admin only.</summary>
public sealed class CreateUserEndpoint(IRepository<User> repo)
  : Endpoint<CreateUserRequest, Results<Created<UserDto>, ValidationProblem>>
{
  public override void Configure()
  {
    Post("/users");
    Roles("Admin");
    Tags("Users");
    Summary(s =>
    {
      s.Summary = "Create a new user (Admin)";
      s.Description = "Creates a user with an auto-generated temporary password. Password is logged on first startup only.";
      s.Responses[201] = "User created";
      s.Responses[400] = "Validation error";
    });
  }

  public override async Task<Results<Created<UserDto>, ValidationProblem>>
    ExecuteAsync(CreateUserRequest req, CancellationToken ct)
  {
    var tempPassword = GeneratePassword();
    var hash = BCrypt.Net.BCrypt.HashPassword(tempPassword);

    var user = Domain.UserAggregate.User.Create(req.FullName, req.Email, req.Role, hash);
    await repo.AddAsync(user, ct);
    await repo.SaveChangesAsync(ct);

    // Temporary password is logged; in production a welcome e-mail would be sent instead.
    Logger.LogWarning("Temporary password for {Email}: {Password}", user.Email, tempPassword);

    return TypedResults.Created($"/users/{user.Id}", UserDto.From(user));
  }

  private static string GeneratePassword(int length = 12)
  {
    const string chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$";
    using var rng = System.Security.Cryptography.RandomNumberGenerator.Create();
    var bytes = new byte[length];
    rng.GetBytes(bytes);
    return new string(bytes.Select(b => chars[b % chars.Length]).ToArray());
  }
}

public sealed class CreateUserValidator : Validator<CreateUserRequest>
{
  public CreateUserValidator()
  {
    RuleFor(x => x.FullName).NotEmpty().MaximumLength(200);
    RuleFor(x => x.Email).NotEmpty().EmailAddress().MaximumLength(254);
    RuleFor(x => x.Role).IsInEnum();
  }
}
