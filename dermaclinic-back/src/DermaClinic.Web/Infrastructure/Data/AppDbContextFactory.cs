using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace DermaClinic.Web.Infrastructure.Data;

/// <summary>
/// Design-time factory used exclusively by `dotnet ef migrations add`.
/// NOT used at runtime – Aspire injects the connection string via environment.
/// </summary>
public class AppDbContextFactory : IDesignTimeDbContextFactory<AppDbContext>
{
  public AppDbContext CreateDbContext(string[] args)
  {
    var optionsBuilder = new DbContextOptionsBuilder<AppDbContext>();

    // Use a local PostgreSQL instance for design‑time migration generation.
    // Aspire overrides this at runtime.
    optionsBuilder.UseNpgsql(
      "Host=localhost;Database=DermaClinic;Username=postgres;Password=postgres",
      b => b.MigrationsAssembly(typeof(AppDbContextFactory).Assembly.FullName));

    return new AppDbContext(optionsBuilder.Options);
  }
}