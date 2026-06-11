using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.HomepageAggregate.Specifications;
using DermaClinic.Web.Infrastructure.Data;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.Homepage.Admin.Items;

public sealed class DeleteItemRequest
{
  public int SectionId { get; init; }
  public int ItemId { get; init; }
}

/// <summary>DELETE /homepage/{sectionId}/items/{itemId}. Admin only.</summary>
public sealed class DeleteItemEndpoint(AppDbContext db)
  : Endpoint<DeleteItemRequest, Results<NoContent, NotFound>>
{
  public override void Configure()
  {
    Delete("/homepage/{sectionId}/items/{itemId}");
    Roles("Admin");
    Tags("Homepage - Admin");
    Summary(s => { s.Summary = "Delete a single homepage item"; });
  }

  public override async Task<Results<NoContent, NotFound>>
    ExecuteAsync(DeleteItemRequest req, CancellationToken ct)
  {
    var item = await db.Set<HomepageItem>()
      .FirstOrDefaultAsync(i => i.Id == req.ItemId && i.HomepageSectionId == req.SectionId, ct);

    if (item is null) return TypedResults.NotFound();

    db.Set<HomepageItem>().Remove(item);
    await db.SaveChangesAsync(ct);
    return TypedResults.NoContent();
  }
}
