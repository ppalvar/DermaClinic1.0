using DermaClinic.Web.Domain.HomepageAggregate;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Homepage.Admin.Sections;

/// <summary>POST /homepage â€“ creates a new section. Admin only.</summary>
public sealed class CreateSectionEndpoint(IRepository<HomepageSection> repo)
  : Endpoint<SectionRequest, Results<Created<HomepageSectionDto>, ValidationProblem>>
{
  public override void Configure()
  {
    Post("/homepage");
    Roles("Admin");
    Tags("Homepage - Admin");
    Summary(s =>
    {
      s.Summary  = "Create a homepage section";
      s.Responses[201] = "Section created";
      s.Responses[400] = "Validation error";
    });
  }

  public override async Task<Results<Created<HomepageSectionDto>, ValidationProblem>>
    ExecuteAsync(SectionRequest req, CancellationToken ct)
  {
    var section = HomepageSection.Create(req.ToPayload());
    await repo.AddAsync(section, ct);
    await repo.SaveChangesAsync(ct);

    return TypedResults.Created($"/homepage/{section.Id}", section.ToDto());
  }
}

public sealed class CreateSectionValidator : Validator<SectionRequest>
{
  public CreateSectionValidator()
  {
    RuleFor(x => x.SectionType).NotEmpty().MaximumLength(40);
    RuleFor(x => x.AdminLabel).NotEmpty().MaximumLength(160);
  }
}
