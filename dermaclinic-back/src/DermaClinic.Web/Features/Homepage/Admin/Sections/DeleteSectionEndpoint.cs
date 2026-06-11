using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.HomepageAggregate.Specifications;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Homepage.Admin.Sections;

public sealed class DeleteSectionRequest { public int Id { get; init; } }

/// <summary>DELETE /homepage/{id} â€“ deletes section and all child items. Admin only.</summary>
public sealed class DeleteSectionEndpoint(IRepository<HomepageSection> repo)
  : Endpoint<DeleteSectionRequest, Results<NoContent, NotFound>>
{
  public override void Configure()
  {
    Delete("/homepage/{id}");
    Roles("Admin");
    Tags("Homepage - Admin");
    Summary(s => { s.Summary = "Delete a homepage section (cascade deletes items)"; });
  }

  public override async Task<Results<NoContent, NotFound>>
    ExecuteAsync(DeleteSectionRequest req, CancellationToken ct)
  {
    var section = await repo.FirstOrDefaultAsync(new HomepageSectionByIdSpec(req.Id), ct);
    if (section is null) return TypedResults.NotFound();

    await repo.DeleteAsync(section, ct);
    await repo.SaveChangesAsync(ct);
    return TypedResults.NoContent();
  }
}
