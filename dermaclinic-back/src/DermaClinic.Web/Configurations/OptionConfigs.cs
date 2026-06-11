using Ardalis.ListStartupServices;
using DermaClinic.Web.Features.Auth;

namespace DermaClinic.Web.Configurations;

public static class OptionConfigs
{
  public static IServiceCollection AddOptionConfigs(
    this IServiceCollection services,
    IConfiguration          configuration,
    ILogger                 logger,
    WebApplicationBuilder   builder)
  {
    services
      .Configure<DatabaseOptions>(configuration.GetSection("DatabaseOptions"))
      .Configure<JwtOptions>(configuration.GetSection(JwtOptions.SectionName));

    if (builder.Environment.IsDevelopment())
    {
      services.Configure<ServiceConfig>(cfg =>
      {
        cfg.Services = new List<ServiceDescriptor>(builder.Services);
        cfg.Path     = "/listservices";
      });
    }

    logger.LogInformation("{Project} were configured", "Options");
    return services;
  }
}
