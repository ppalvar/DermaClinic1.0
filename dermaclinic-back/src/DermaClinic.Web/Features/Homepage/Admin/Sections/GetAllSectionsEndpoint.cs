using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.HomepageAggregate.Specifications;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Homepage.Admin.Sections;

/// <summary>GET /homepage â€“ all sections (including drafts). Admin only.</summary>
public sealed class GetAllSectionsEndpoint(IReadRepository<HomepageSection> repo)
  : EndpointWithoutRequest<Ok<IReadOnlyList<HomepageSectionDto>>>
{
  public override void Configure()
  {
    Get("/homepage");
    Roles("Admin");
    Tags("Homepage - Admin");
    Summary(s =>
    {
      s.Summary     = "Get all homepage sections (Admin)";
      s.Description = "Returns all sections including drafts. Requires Admin role.";
    });
  }

  public override async Task<Ok<IReadOnlyList<HomepageSectionDto>>>
    ExecuteAsync(CancellationToken ct)
  {
    var sections = await repo.ListAsync(new AllHomepageSectionsSpec(), ct);
    return TypedResults.Ok<IReadOnlyList<HomepageSectionDto>>(
      sections.Select(s => s.ToDto()).ToList());
  }
}
