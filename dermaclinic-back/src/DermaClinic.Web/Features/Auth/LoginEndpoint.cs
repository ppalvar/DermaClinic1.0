using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Domain.UserAggregate.Specifications;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Auth;

//  Request / Response DTOs 

public sealed record LoginRequest(string Email, string Password);

public sealed record UserLoginResponse(
  int Id,
  string FullName,
  string Email,
  string Role
);

public sealed record LoginResponse(
  string Token,
  UserLoginResponse User
  );

//  Endpoint 

/// <summary>POST /auth/login â€“ validates credentials and returns a signed JWT.</summary>
public sealed class LoginEndpoint(
  IReadRepository<User> users,
  JwtService jwtService)
  : Endpoint<LoginRequest, Results<Ok<LoginResponse>, UnauthorizedHttpResult>>
{
  public override void Configure()
  {
    Post("/auth/login");
    AllowAnonymous();
    Tags("Auth");
    Summary(s =>
    {
      s.Summary = "Authenticate and obtain a JWT";
      s.Description = "Validates email + password and returns a signed bearer token.";
      s.Responses[200] = "Authenticated successfully";
      s.Responses[401] = "Wrong credentials or inactive account";
    });
  }

  public override async Task<Results<Ok<LoginResponse>, UnauthorizedHttpResult>>
    ExecuteAsync(LoginRequest req, CancellationToken ct)
  {
    var user = await users.FirstOrDefaultAsync(
      new UserByEmailSpec(req.Email), ct);

    if (user is null ||
        user.PasswordHash is null ||
        !BCrypt.Net.BCrypt.Verify(req.Password, user.PasswordHash))
    {
      return TypedResults.Unauthorized();
    }

    var token = jwtService.CreateToken(user);
    var response = new LoginResponse(token, new UserLoginResponse(user.Id,
                                                                  user.FullName,
                                                                  user.Email,
                                                                  user.Role.ToString()));
    return TypedResults.Ok(response);
  }
}

//  Validator 

public sealed class LoginRequestValidator : Validator<LoginRequest>
{
  public LoginRequestValidator()
  {
    RuleFor(x => x.Email).NotEmpty().EmailAddress();
    RuleFor(x => x.Password).NotEmpty();
  }
}
