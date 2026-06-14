using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>Lab tests, biopsies, dermoscopy photos, cultures, etc. ordered at a visit.</summary>
public class ComplementaryStudy : EntityBase
{
    public int VisitId { get; private set; }

    public StudyType StudyType { get; private set; }

    [Required, MaxLength(300)]
    public string Name { get; private set; } = string.Empty;

    public DateOnly? OrderedDate { get; private set; }
    public DateOnly? ResultDate { get; private set; }

    [MaxLength(3000)]
    public string? Result { get; private set; }

    [MaxLength(1000)]
    public string? AttachmentUrl { get; private set; }

    public bool IsAbnormal { get; private set; }

    [MaxLength(500)]
    public string? Notes { get; private set; }

    public DateTime CreatedAt { get; private set; } = DateTime.UtcNow;
    public int CreatedByUserId { get; private set; }

    public Visit Visit { get; private set; } = null!;

    private ComplementaryStudy() { }

    public void SetAttachmentUrl(string url)
    {
        AttachmentUrl = url?.Trim();
    }

    public static ComplementaryStudy Create(int visitId, StudyType studyType, string name,
        int createdByUserId, DateOnly? orderedDate = null, DateOnly? resultDate = null,
        string? result = null, string? attachmentUrl = null, bool isAbnormal = false,
        string? notes = null)
    {
        return new ComplementaryStudy
        {
            VisitId         = visitId,
            StudyType       = studyType,
            Name            = name.Trim(),
            OrderedDate     = orderedDate,
            ResultDate      = resultDate,
            Result          = result?.Trim(),
            AttachmentUrl   = attachmentUrl?.Trim(),
            IsAbnormal      = isAbnormal,
            Notes           = notes?.Trim(),
            CreatedByUserId = createdByUserId,
            CreatedAt       = DateTime.UtcNow
        };
    }
}