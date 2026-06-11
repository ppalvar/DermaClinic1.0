using System.Reflection;
using Microsoft.EntityFrameworkCore;
using DermaClinic.Web.Domain.AppointmentAggregate;
using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.UserAggregate;
using DermaClinic.Web.Domain.Shared;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace DermaClinic.Web.Infrastructure.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
  protected override void OnModelCreating(ModelBuilder modelBuilder)
  {
    base.OnModelCreating(modelBuilder);

    DiscoverEntities(modelBuilder);

    modelBuilder.ApplyConfigurationsFromAssembly(Assembly.GetExecutingAssembly());
  }

  public override int SaveChanges() => SaveChangesAsync().GetAwaiter().GetResult();

  private void DiscoverEntities(ModelBuilder modelBuilder)
  {
    var entityTypes = Assembly.GetExecutingAssembly()
            .GetTypes()
            .Where(t => t.IsClass && !t.IsAbstract && t.IsPublic
                        && t.IsSubclassOf(typeof(EntityBase)))
            .ToList();

    foreach (var entityType in entityTypes)
    {
      modelBuilder.Entity(entityType);
    }
  }
  protected override void ConfigureConventions(ModelConfigurationBuilder configurationBuilder)
  {
    configurationBuilder
        .Properties<Enum>()
        .HaveConversion<string>();

    configurationBuilder
        .Properties<MultiLanguageText>()
        .HaveConversion<MultiLanguageTextConverter>()
        .HaveColumnType("jsonb");
  }
}
