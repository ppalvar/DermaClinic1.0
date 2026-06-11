using System.Text;
using DermaClinic.Web.Features.Auth;
using DermaClinic.Web.Infrastructure;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;

namespace DermaClinic.Web.Configurations;

public static class ServiceConfigs
{
  public static IServiceCollection AddServiceConfigs(
    this IServiceCollection services,
    ILogger                 logger,
    WebApplicationBuilder   builder)
  {
    services.AddInfrastructureServices(builder.Configuration, logger)
            .AddMediatorSourceGen(logger);

    services.AddScoped<JwtService>();

    //  JWT Bearer authentication 
    var jwtSection = builder.Configuration.GetSection(JwtOptions.SectionName);
    var secret     = jwtSection["Secret"] ?? throw new InvalidOperationException("Jwt:Secret is required.");

    services
      .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
      .AddJwtBearer(opts =>
      {
        opts.TokenValidationParameters = new TokenValidationParameters
        {
          ValidateIssuer           = true,
          ValidIssuer              = jwtSection["Issuer"] ?? "DermaClinic",
          ValidateAudience         = true,
          ValidAudience            = jwtSection["Audience"] ?? "DermaClinic.Backoffice",
          ValidateIssuerSigningKey = true,
          IssuerSigningKey         = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret)),
          ValidateLifetime         = true,
          ClockSkew                = TimeSpan.Zero,
        };
      });

    services.AddAuthorization();

    //  CORS â€“ allow any origin in dev; tighten in production 
    services.AddCors(opts =>
      opts.AddDefaultPolicy(policy =>
      {
        if (builder.Environment.IsDevelopment())
          policy.AllowAnyOrigin().AllowAnyMethod().AllowAnyHeader();
        else
          policy.WithOrigins(
              builder.Configuration["AllowedOrigins"]?.Split(',') ?? [])
            .AllowAnyMethod()
            .AllowAnyHeader();
      }));

    logger.LogInformation("{Project} services registered", "Auth, Infrastructure, CORS");
    return services;
  }
}
