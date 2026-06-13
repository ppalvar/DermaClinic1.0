using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>
/// An active compound inside a compound medication.
/// e.g. Diprogenta = Betametasona 0.05% + Gentamicina 0.1%
/// </summary>
public class MedicationIngredient : EntityBase
{
    public int MedicationId { get; private set; }

    [Required, MaxLength(200)]
    public string ActiveSubstance { get; private set; } = string.Empty;

    [MaxLength(50)]
    public string? Concentration { get; private set; }

    [MaxLength(200)]
    public string? Notes { get; private set; }

    // Navigation
    public Medication Medication { get; private set; } = null!;

    private MedicationIngredient() { }

    public static MedicationIngredient Create(int medicationId, string activeSubstance,
        string? concentration = null, string? notes = null)
    {
        return new MedicationIngredient
        {
            MedicationId    = medicationId,
            ActiveSubstance = activeSubstance.Trim(),
            Concentration   = concentration?.Trim(),
            Notes           = notes?.Trim()
        };
    }
}