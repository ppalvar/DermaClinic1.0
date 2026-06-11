using DermaClinic.Web.Domain.HomepageAggregate;

namespace DermaClinic.Web.Domain.HomepageAggregate.Specifications;

public sealed class HomepageSectionByIdSpec : SingleResultSpecification<HomepageSection>
{
  public HomepageSectionByIdSpec(int id)
    => Query.Where(s => s.Id == id).Include(s => s.Items);
}
