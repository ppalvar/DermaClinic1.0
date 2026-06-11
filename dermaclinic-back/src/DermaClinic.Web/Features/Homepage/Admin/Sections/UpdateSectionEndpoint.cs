using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.HomepageAggregate.Specifications;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Homepage.Admin.Sections;

public sealed class UpdateSectionRequest : SectionRequest
{
  public int Id { get; init; }
}

/// <summary>PUT /homepage/{id} â€“ updates section metadata. Admin only.</summary>
public sealed class UpdateSectionEndpoint(IRepository<HomepageSection> repo)
  : Endpoint<UpdateSectionRequest, Results<Ok<HomepageSectionDto>, NotFound, ValidationProblem>>
{
  public override void Configure()
  {
    Put("/homepage/{id}");
    Roles("Admin");
    Tags("Homepage - Admin");
    Summary(s => { s.Summary = "Update a homepage section"; });
  }

  public override async Task<Results<Ok<HomepageSectionDto>, NotFound, ValidationProblem>>
    ExecuteAsync(UpdateSectionRequest req, CancellationToken ct)
  {
    var section = await repo.FirstOrDefaultAsync(new HomepageSectionByIdSpec(req.Id), ct);
    if (section is null) return TypedResults.NotFound();

    section.Update(req.ToPayload());
    await repo.UpdateAsync(section, ct);
    await repo.SaveChangesAsync(ct);

    return TypedResults.Ok(section.ToDto());
  }
}

public sealed class UpdateSectionValidator : Validator<UpdateSectionRequest>
{
  public UpdateSectionValidator()
  {
    RuleFor(x => x.SectionType).NotEmpty().MaximumLength(40);
    RuleFor(x => x.AdminLabel).NotEmpty().MaximumLength(160);
  }
}
