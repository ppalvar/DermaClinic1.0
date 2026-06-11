using Microsoft.EntityFrameworkCore.Diagnostics;

namespace DermaClinic.Web.Infrastructure.Data;

/// <summary>Dispatches domain events after every successful SaveChanges.</summary>
public class EventDispatchInterceptor(IDomainEventDispatcher domainEventDispatcher) : SaveChangesInterceptor
{
  public override async ValueTask<int> SavedChangesAsync(
    SaveChangesCompletedEventData eventData,
    int result,
    CancellationToken cancellationToken = default)
  {
    if (eventData.Context is AppDbContext ctx)
    {
      var entities = ctx.ChangeTracker
        .Entries<HasDomainEventsBase>()
        .Select(e => e.Entity)
        .Where(e => e.DomainEvents.Any())
        .ToArray();

      await domainEventDispatcher.DispatchAndClearEvents(entities);
    }

    return await base.SavedChangesAsync(eventData, result, cancellationToken);
  }
}
