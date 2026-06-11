using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using DermaClinic.Web.Domain.UserAggregate;
using Microsoft.Extensions.Options;
using Microsoft.IdentityModel.Tokens;

namespace DermaClinic.Web.Features.Auth;

/// <summary>Creates and validates JWTs for back-office authentication.</summary>
public sealed class JwtService(IOptions<JwtOptions> opts)
{
  private readonly JwtOptions              _opts    = opts.Value;
  private readonly JwtSecurityTokenHandler _handler = new();

  private SymmetricSecurityKey SigningKey =>
    new(Encoding.UTF8.GetBytes(_opts.Secret));

  public string CreateToken(User user)
  {
    var claims = new[]
    {
      new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
      new Claim(ClaimTypes.Name,           user.FullName),
      new Claim(ClaimTypes.Email,          user.Email),
      new Claim(ClaimTypes.Role,           user.Role.ToString()),
    };

    var credentials = new SigningCredentials(SigningKey, SecurityAlgorithms.HmacSha256);
    var now         = DateTime.UtcNow;

    var token = new JwtSecurityToken(
      issuer            : _opts.Issuer,
      audience          : _opts.Audience,
      claims            : claims,
      notBefore         : now,
      expires           : now.AddMinutes(_opts.ExpiresMinutes),
      signingCredentials: credentials);

    return _handler.WriteToken(token);
  }

  public ClaimsPrincipal? ValidateToken(string? token)
  {
    if (string.IsNullOrWhiteSpace(token)) return null;

    var parameters = new TokenValidationParameters
    {
      ValidateIssuer           = true,
      ValidIssuer              = _opts.Issuer,
      ValidateAudience         = true,
      ValidAudience            = _opts.Audience,
      ValidateIssuerSigningKey = true,
      IssuerSigningKey         = SigningKey,
      ValidateLifetime         = true,
      ClockSkew                = TimeSpan.Zero,
      NameClaimType            = ClaimTypes.Name,
      RoleClaimType            = ClaimTypes.Role,
    };

    try { return _handler.ValidateToken(token, parameters, out _); }
    catch (SecurityTokenException) { return null; }
  }
}
