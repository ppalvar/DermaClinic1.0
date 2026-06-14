using FastEndpoints;
using FastEndpoints.Swagger;
using DermaClinic.Web.Configurations;
using Serilog;

var builder = WebApplication.CreateBuilder(args);

builder.AddServiceDefaults()
       .AddLoggerConfigs();

using var loggerFactory  = LoggerFactory.Create(cfg => cfg.AddConsole());
var       startupLogger  = loggerFactory.CreateLogger<Program>();

startupLogger.LogInformation("Starting DermaClinic API");

builder.Services.AddOptionConfigs(builder.Configuration, startupLogger, builder);
builder.Services.AddServiceConfigs(startupLogger, builder);

builder.Services
  .AddFastEndpoints()
  .SwaggerDocument(o => o.ShortSchemaNames = true);

var app = builder.Build();

app.UseCors();
app.UseStaticFiles();   // serves /uploads/* for local image storage

await app.UseAppMiddlewareAndSeedDatabase();

app.MapDefaultEndpoints(); // Aspire health checks

app.Run();

public partial class Program { }
