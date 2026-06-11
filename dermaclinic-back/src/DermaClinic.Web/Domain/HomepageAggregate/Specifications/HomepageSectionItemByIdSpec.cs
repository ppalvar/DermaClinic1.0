using DermaClinic.Web.Domain.HomepageAggregate;

namespace DermaClinic.Web.Domain.HomepageAggregate.Specifications;

public sealed class HomepageSectionItemByIdSpec : SingleResultSpecification<HomepageSection>
{
  public HomepageSectionItemByIdSpec(int sectionId, int itemId)
    => Query.Where(s => s.Id == sectionId)
            .Include(s => s.Items.Where(i => i.Id == itemId));
}
