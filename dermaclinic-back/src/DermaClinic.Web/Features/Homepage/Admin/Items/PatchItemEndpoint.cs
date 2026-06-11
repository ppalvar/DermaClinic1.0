using DermaClinic.Web.Domain.HomepageAggregate;
using DermaClinic.Web.Domain.HomepageAggregate.Specifications;
using DermaClinic.Web.Domain.Shared;
using FastEndpoints;
using Microsoft.AspNetCore.Http.HttpResults;

namespace DermaClinic.Web.Features.Homepage.Admin.Items;

public sealed class PatchItemRequest
{
  public int              SectionId    { get; init; }
  public int              ItemId       { get; init; }
  public bool?            IsPublished  { get; init; }
  public int?             DisplayOrder { get; init; }
  public MultiLangRequest? Label       { get; init; }
  public MultiLangRequest? Title       { get; init; }
  public MultiLangRequest? Body        { get; init; }
  public string?          ImageUrl     { get; init; }
  public MultiLangRequest? ImageAlt    { get; init; }
  public MultiLangRequest? CtaLabel    { get; init; }
  public string?          CtaUrl       { get; init; }
  public string?          CssVariant   { get; init; }

  public ItemPatchPayload ToPatchPayload() => new(
    IsPublished  : IsPublished,
    DisplayOrder : DisplayOrder,
    Label        : Label?.ToMultiLang(),
    Title        : Title?.ToMultiLang(),
    Body         : Body?.ToMultiLang(),
    ImageUrl     : ImageUrl,
    ImageAlt     : ImageAlt?.ToMultiLang(),
    CtaLabel     : CtaLabel?.ToMultiLang(),
    CtaUrl       : CtaUrl,
    CssVariant   : CssVariant);
}

/// <summary>PATCH /homepage/{sectionId}/items/{itemId} â€“ partial update. Admin only.</summary>
public sealed class PatchItemEndpoint(IRepository<HomepageSection> repo)
  : Endpoint<PatchItemRequest, Results<Ok<HomepageItemDto>, NotFound>>
{
  public override void Configure()
  {
    Patch("/homepage/{sectionId}/items/{itemId}");
    Roles("Admin");
    Tags("Homepage - Admin");
    Summary(s => { s.Summary = "Partially update a homepage item (toggle published, etc.)"; });
  }

  public override async Task<Results<Ok<HomepageItemDto>, NotFound>>
    ExecuteAsync(PatchItemRequest req, CancellationToken ct)
  {
    var section = await repo.FirstOrDefaultAsync(
      new HomepageSectionItemByIdSpec(req.SectionId, req.ItemId), ct);

    var item = section?.Items.FirstOrDefault(i => i.Id == req.ItemId);
    if (section is null || item is null) return TypedResults.NotFound();

    item.Patch(req.ToPatchPayload());
    await repo.UpdateAsync(section, ct);
    await repo.SaveChangesAsync(ct);

    return TypedResults.Ok(item.ToDto());
  }
}
