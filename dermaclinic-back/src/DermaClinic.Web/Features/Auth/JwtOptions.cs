namespace DermaClinic.Web.Features.Auth;

public sealed class JwtOptions
{
  public const string SectionName = "Jwt";

  public string Secret         { get; init; } = string.Empty;
  public string Issuer         { get; init; } = "DermaClinic";
  public string Audience       { get; init; } = "DermaClinic.Backoffice";
  public int    ExpiresMinutes { get; init; } = 60;
}
