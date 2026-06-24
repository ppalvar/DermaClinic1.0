using Ardalis.GuardClauses;
using DermaClinic.Web.Infrastructure.Data;
using DermaClinic.Web.Domain.Pdf;
using DermaClinic.Web.Infrastructure.Pdf;
using Microsoft.EntityFrameworkCore;
using QuestPDF.Infrastructure;

namespace DermaClinic.Web.Infrastructure;

public static class InfrastructureServiceExtensions
{
  public static IServiceCollection AddInfrastructureServices(
    this IServiceCollection services,
    ConfigurationManager config,
    ILogger logger)
  {
    QuestPDF.Settings.License = LicenseType.Community;

    services.AddSingleton<IPdfStyleProvider, JsonPdfStyleProvider>();
    services.AddSingleton<IPdfExportService, QuestPdfExportService>();
    services.AddTransient<IPdfDocumentBuilder, QuestPdfDocumentBuilder>();

    // File storage (swap LocalFileService with a cloud implementation in production)
    services.AddScoped<DermaClinic.Web.Infrastructure.Services.IFileService,
                       DermaClinic.Web.Infrastructure.Services.LocalFileService>();
    var connectionString = config.GetConnectionString("AppDb_Postgres");
    Guard.Against.Null(connectionString, message: "AppDb connection string is required. Run via Aspire.");

    services.AddScoped<EventDispatchInterceptor>();
    services.AddScoped<IDomainEventDispatcher, MediatorDomainEventDispatcher>();

    services.AddDbContext<AppDbContext>((provider, options) =>
    {
      var interceptor = provider.GetRequiredService<EventDispatchInterceptor>();
      options.UseNpgsql(connectionString);
      options.AddInterceptors(interceptor);
    });

    services.AddScoped(typeof(IRepository<>), typeof(EfRepository<>))
            .AddScoped(typeof(IReadRepository<>), typeof(EfRepository<>));

    logger.LogInformation("{Project} services registered", "Infrastructure");
    return services;
  }
}
