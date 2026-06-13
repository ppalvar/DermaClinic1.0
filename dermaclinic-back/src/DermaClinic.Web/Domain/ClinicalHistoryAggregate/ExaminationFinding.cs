using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>An elementary skin lesion recorded during physical examination.</summary>
public class ExaminationFinding : EntityBase
{
    public int VisitId { get; private set; }

    public BodyZone BodyZone { get; private set; }
    public PrimaryLesionType PrimaryLesion { get; private set; }
    public SecondaryLesionType SecondaryLesion { get; private set; }

    [MaxLength(100)]
    public string? Color { get; private set; }

    [MaxLength(100)]
    public string? Size { get; private set; }

    public LesionDistribution Distribution { get; private set; }

    [MaxLength(100)]
    public string? Morphology { get; private set; }

    [MaxLength(100)]
    public string? Surface { get; private set; }

    public bool IsPruriginous { get; private set; }
    public bool IsPainful { get; private set; }

    [MaxLength(1000)]
    public string? Notes { get; private set; }

    public Visit Visit { get; private set; } = null!;

    private ExaminationFinding() { }

    public static ExaminationFinding Create(int visitId, BodyZone bodyZone,
        PrimaryLesionType primaryLesion, SecondaryLesionType secondaryLesion,
        LesionDistribution distribution,
        string? color = null, string? size = null, string? morphology = null,
        string? surface = null, bool isPruriginous = false, bool isPainful = false,
        string? notes = null)
    {
        return new ExaminationFinding
        {
            VisitId         = visitId,
            BodyZone        = bodyZone,
            PrimaryLesion   = primaryLesion,
            SecondaryLesion = secondaryLesion,
            Distribution    = distribution,
            Color           = color?.Trim(),
            Size            = size?.Trim(),
            Morphology      = morphology?.Trim(),
            Surface         = surface?.Trim(),
            IsPruriginous   = isPruriginous,
            IsPainful       = isPainful,
            Notes           = notes?.Trim()
        };
    }
}