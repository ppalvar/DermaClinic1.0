using DermaClinic.Web.Domain.HomepageAggregate;

namespace DermaClinic.Web.Domain.HomepageAggregate.Specifications;

/// <summary>Returns ALL sections (including drafts) with all items â€“ for back-office use.</summary>
public sealed class AllHomepageSectionsSpec : Specification<HomepageSection>
{
  public AllHomepageSectionsSpec()
    => Query.Include(s => s.Items)
            .OrderBy(s => s.DisplayOrder)
            .ThenBy(s => s.Id);
}
