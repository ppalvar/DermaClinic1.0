using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.HomepageAggregate.Specifications;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Homepage.Public;

/// <summary>GET /homepage/public â€“ returns all published sections for the public home page.</summary>
public sealed class GetPublicHomepageEndpoint(IReadRepository<HomepageSection> repo)
  : EndpointWithoutRequest<Ok<IReadOnlyList<HomepageSectionDto>>>
{
  public override void Configure()
  {
    Get("/homepage/public");
    AllowAnonymous();
    Tags("Homepage");
    Summary(s =>
    {
      s.Summary     = "Get published homepage sections";
      s.Description = "Returns all published sections with their published items, ordered by displayOrder.";
      s.Responses[200] = "Published homepage sections";
    });
  }

  public override async Task<Ok<IReadOnlyList<HomepageSectionDto>>>
    ExecuteAsync(CancellationToken ct)
  {
    var sections = await repo.ListAsync(new PublishedHomepageSectionsSpec(), ct);
    return TypedResults.Ok<IReadOnlyList<HomepageSectionDto>>(
      sections.Select(s => s.ToDto()).ToList());
  }
}
