using DermaClinic.Web.Domain.AppointmentAggregate;

namespace DermaClinic.Web.Domain.AppointmentAggregate.Specifications;

public sealed class AppointmentByIdSpec : SingleResultSpecification<AppointmentRequest>
{
  public AppointmentByIdSpec(int id) => Query.Where(a => a.Id == id);
}
