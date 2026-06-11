using Ardalis.ListStartupServices;
using FastEndpoints;
using FastEndpoints.Swagger;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using DermaClinic.Web.Infrastructure.Data;
using Scalar.AspNetCore;
using System.Text.Json.Serialization;

namespace DermaClinic.Web.Configurations;

public static class MiddlewareConfig
{
  public static async Task<IApplicationBuilder> UseAppMiddlewareAndSeedDatabase(this WebApplication app)
  {
    if (app.Environment.IsDevelopment())
    {
      app.UseDeveloperExceptionPage();
      app.UseShowAllServicesMiddleware();
    }
    else
    {
      app.UseDefaultExceptionHandler();
      app.UseHsts();
    }

    app.UseAuthentication();
    app.UseAuthorization();
    app.UseFastEndpoints(c =>
{
    c.Serializer.Options.Converters.Add(new JsonStringEnumConverter());
});

    if (app.Environment.IsDevelopment())
    {
      app.UseSwaggerGen(o => o.Path = "/openapi/{documentName}.json");
      app.MapScalarApiReference();
    }

    app.UseHttpsRedirection();

    await SeedDatabase(app);
    return app;
  }

  private static async Task SeedDatabase(WebApplication app)
  {
    using var scope   = app.Services.CreateScope();
    var       db      = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    var       logger  = scope.ServiceProvider.GetRequiredService<ILogger<Program>>();
    var       dbOpts  = scope.ServiceProvider.GetService<IOptions<DatabaseOptions>>()?.Value;

    try
    {
      if (app.Environment.IsDevelopment() && dbOpts?.RecreateOnStartup == true)
      {
        logger.LogWarning("Dropping database (DatabaseOptions:RecreateOnStartup = true)...");
        await db.Database.EnsureDeletedAsync();
      }

      logger.LogInformation("Applying database migrations...");
      await db.Database.MigrateAsync();

      await SeedData.InitializeAsync(db, logger);
    }
    catch (Exception ex)
    {
      logger.LogError(ex, "An error occurred seeding the DB. {Message}", ex.Message);
    }
  }
}
