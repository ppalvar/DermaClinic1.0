using System.Security.Claims;
using DermaClinic.Web.Domain.ClinicalHistoryAggregate;
using DermaClinic.Web.Infrastructure.Data;
using DermaClinic.Web.Infrastructure.Services;
using FastEndpoints;
using FluentValidation;
using Microsoft.AspNetCore.Http.HttpResults;
using Microsoft.EntityFrameworkCore;

namespace DermaClinic.Web.Features.ClinicalHistory;

public sealed class UploadStudyImageRequest
{
    public int StudyId { get; init; }

    /// <summary>Pure base64 string (no data-URL prefix).</summary>
    public string Base64Data { get; init; } = string.Empty;

    public string FileName { get; init; } = "image.jpg";
    public string ContentType { get; init; } = "image/jpeg";
}

public sealed record UploadStudyImageResponse(int StudyId, List<string> AttachmentUrls);

/// <summary>POST /clinical/studies/{studyId}/image - upload an image for an ImageFile study.</summary>
public sealed class UploadStudyImageEndpoint(AppDbContext db, IFileService fileService)
    : Endpoint<UploadStudyImageRequest, Results<Ok<UploadStudyImageResponse>, NotFound, ValidationProblem>>
{
    public override void Configure()
    {
        Post("/clinical/studies/{studyId}/image");
        Roles("Admin", "Doctor");
        Tags("Clinical History");
        Summary(s => { s.Summary = "Upload a base64 image for a complementary study of type ImageFile"; });
    }

    public override async Task<Results<Ok<UploadStudyImageResponse>, NotFound, ValidationProblem>>
        ExecuteAsync(UploadStudyImageRequest req, CancellationToken ct)
    {
        var study = await db.Set<ComplementaryStudy>()
            .FirstOrDefaultAsync(s => s.Id == req.StudyId, ct);

        if (study is null) return TypedResults.NotFound();

        var url = await fileService.SaveBase64FileAsync(
            req.Base64Data, req.FileName, req.ContentType, ct);

        study.AddAttachmentUrl(url);
        await db.SaveChangesAsync(ct);

        return TypedResults.Ok(new UploadStudyImageResponse(study.Id, study.AttachmentUrls));
    }
}

public sealed class UploadStudyImageValidator : Validator<UploadStudyImageRequest>
{
    public UploadStudyImageValidator()
    {
        RuleFor(x => x.Base64Data).NotEmpty().WithMessage("Base64Data is required.");
        RuleFor(x => x.FileName).NotEmpty().MaximumLength(300);
        RuleFor(x => x.ContentType)
            .NotEmpty()
            .Must(ct => ct.StartsWith("image/"))
            .WithMessage("Only image content types are allowed.");
    }
}

public sealed class UploadHomepageImageRequest
{
    public string Base64Data { get; init; } = string.Empty;
    public string FileName { get; init; } = "image.jpg";
    public string ContentType { get; init; } = "image/jpeg";
}

public sealed record UploadHomepageImageResponse(string Url);

public sealed class UploadHomepageImageEndpoint(DermaClinic.Web.Infrastructure.Services.IFileService fileService)
    : Endpoint<UploadHomepageImageRequest, Results<Ok<UploadHomepageImageResponse>, ValidationProblem>>
{
    public override void Configure()
    {
        Post("/homepage/upload-image");
        Roles("Admin", "Doctor");
        Tags("Homepage");
        Summary(s => { s.Summary = "Upload a base64 image for use in homepage sections"; });
    }

    public override async Task<Results<Ok<UploadHomepageImageResponse>, ValidationProblem>>
        ExecuteAsync(UploadHomepageImageRequest req, CancellationToken ct)
    {
        var url = await fileService.SaveBase64FileAsync(
            req.Base64Data, req.FileName, req.ContentType, ct);
        return TypedResults.Ok(new UploadHomepageImageResponse(url));
    }
}

public sealed class UploadHomepageImageValidator : Validator<UploadHomepageImageRequest>
{
    public UploadHomepageImageValidator()
    {
        RuleFor(x => x.Base64Data).NotEmpty().WithMessage("Base64Data is required.");
        RuleFor(x => x.FileName).NotEmpty().MaximumLength(300);
        RuleFor(x => x.ContentType)
            .NotEmpty()
            .Must(ct => ct.StartsWith("image/"))
            .WithMessage("Only image content types are allowed.");
    }
}