using System.ComponentModel.DataAnnotations;
using Ardalis.SharedKernel;

namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

/// <summary>
/// Shared medication catalog. Supports simple and compound medications
/// (e.g. a cream that is a mix of Betametasona + Clioquinol).
/// </summary>
public class Medication : EntityBase, IAggregateRoot
{
    [Required, MaxLength(200)]
    public string GenericName { get; private set; } = string.Empty;

    [MaxLength(200)]
    public string? CommercialName { get; private set; }

    public MedicationForm Form { get; private set; }

    [MaxLength(50)]
    public string? DefaultConcentration { get; private set; }

    /// <summary>True when this entry represents a compound/combination product.</summary>
    public bool IsCompound { get; private set; }

    [MaxLength(500)]
    public string? Notes { get; private set; }

    public bool IsActive { get; private set; } = true;

    // Navigation â€” child ingredients for compound medications
    public ICollection<MedicationIngredient> Ingredients { get; private set; } = new List<MedicationIngredient>();
    public ICollection<Treatment> Treatments { get; private set; } = new List<Treatment>();

    private Medication() { }

    public static Medication Create(string genericName, MedicationForm form,
        string? commercialName = null, string? defaultConcentration = null,
        bool isCompound = false, string? notes = null)
    {
        return new Medication
        {
            GenericName          = genericName.Trim(),
            CommercialName       = commercialName?.Trim(),
            Form                 = form,
            DefaultConcentration = defaultConcentration?.Trim(),
            IsCompound           = isCompound,
            Notes                = notes?.Trim(),
            IsActive             = true
        };
    }
}