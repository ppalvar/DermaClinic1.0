using DermaClinic.Web.Domain.HomepageAggregate;

namespace DermaClinic.Web.Domain.HomepageAggregate.Specifications;

/// <summary>Returns all published sections ordered by DisplayOrder, with their published items.</summary>
public sealed class PublishedHomepageSectionsSpec : Specification<HomepageSection>
{
  public PublishedHomepageSectionsSpec()
    => Query.Where(s => s.IsPublished)
            .Include(s => s.Items.Where(i => i.IsPublished))
            .OrderBy(s => s.DisplayOrder)
            .ThenBy(s => s.Id);
}
