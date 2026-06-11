using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.HomepageAggregate.Specifications;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Homepage.Admin.Items;

public sealed class CreateItemRequest : ItemRequest
{
  public int SectionId { get; init; }
}

/// <summary>POST /homepage/{sectionId}/items â€“ adds an item to a section. Admin only.</summary>
public sealed class CreateItemEndpoint(IRepository<HomepageSection> repo)
  : Endpoint<CreateItemRequest, Results<Created<HomepageItemDto>, NotFound, ValidationProblem>>
{
  public override void Configure()
  {
    Post("/homepage/{sectionId}/items");
    Roles("Admin");
    Tags("Homepage - Admin");
    Summary(s => { s.Summary = "Add an item to a homepage section"; });
  }

  public override async Task<Results<Created<HomepageItemDto>, NotFound, ValidationProblem>>
    ExecuteAsync(CreateItemRequest req, CancellationToken ct)
  {
    var section = await repo.FirstOrDefaultAsync(new HomepageSectionByIdSpec(req.SectionId), ct);
    if (section is null) return TypedResults.NotFound();

    var item = section.AddItem(req.ToPayload());
    await repo.UpdateAsync(section, ct);
    await repo.SaveChangesAsync(ct);

    return TypedResults.Created(
      $"/homepage/{req.SectionId}/items/{item.Id}",
      item.ToDto());
  }
}

public sealed class CreateItemValidator : Validator<CreateItemRequest>
{
  public CreateItemValidator()
  {
    RuleFor(x => x.ItemType).NotEmpty().MaximumLength(40);
  }
}
