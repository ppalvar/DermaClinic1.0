namespace DermaClinic.Web.Domain.Pdf;

/// <summary>
/// DDD value object: provides human-readable, localised translations for every
/// enum and boolean value that may appear in a generated PDF document.
/// Supports Spanish (es), English (en) and Portuguese (pt).
/// Falls back to Spanish when the requested language is unavailable.
/// </summary>
public sealed class EnumTranslations
{
    private readonly string _lang;

    // Private because consumers should use the factory method.
    private EnumTranslations(string lang)
    {
        _lang = lang?.ToLowerInvariant() switch
        {
            "en" => "en",
            "pt" => "pt",
            _ => "es"
        };
    }

    /// <summary>Creates an <see cref="EnumTranslations"/> instance for the given language code.</summary>
    public static EnumTranslations For(string lang) => new(lang);

    // -----------------------------------------------------------------------
    // Public lookup methods
    // -----------------------------------------------------------------------

    public string DocumentType(string value) => Lookup(_documentType, value);
    public string BiologicalSex(string value) => Lookup(_biologicalSex, value);
    public string SkinPhototype(string value) => Lookup(_skinPhototype, value);
    public string VisitType(string value) => Lookup(_visitType, value);
    public string DiagnosisType(string value) => Lookup(_diagnosisType, value);
    public string DiagnosisCategory(string value) => Lookup(_diagnosisCategory, value);
    public string BodyZone(string value) => Lookup(_bodyZone, value);
    public string PrimaryLesion(string value) => Lookup(_primaryLesion, value);
    public string SecondaryLesion(string value) => Lookup(_secondaryLesion, value);
    public string Distribution(string value) => Lookup(_distribution, value);
    public string MedicationForm(string value) => Lookup(_medicationForm, value);
    public string TreatmentRoute(string value) => Lookup(_treatmentRoute, value);
    public string StudyType(string value) => Lookup(_studyType, value);
    public string AttachmentType(string value) => Lookup(_attachmentType, value);
    public string YesNo(bool value) => value ? Lookup(_yesNo, "yes") : Lookup(_yesNo, "no");

    // -----------------------------------------------------------------------
    // Internal lookup helper
    // -----------------------------------------------------------------------

    private string Lookup(
        IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> table,
        string key)
    {
        if (string.IsNullOrEmpty(key)) return string.Empty;

        if (table.TryGetValue(key, out var langs))
        {
            if (langs.TryGetValue(_lang, out var val)) return val;
            if (langs.TryGetValue("es", out var fb)) return fb;
        }

        // Key not found - return the raw value so PDFs are never empty
        return key;
    }

    // -----------------------------------------------------------------------
    // Translation tables (key -> lang -> label)
    // -----------------------------------------------------------------------

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _yesNo =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["yes"] = new Dictionary<string, string> { ["es"] = "Si", ["en"] = "Yes", ["pt"] = "Sim" },
            ["no"] = new Dictionary<string, string> { ["es"] = "No", ["en"] = "No", ["pt"] = "Nao" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _documentType =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["CI"] = new Dictionary<string, string> { ["es"] = "Cedula de Identidad", ["en"] = "National ID", ["pt"] = "Cedula de Identidade" },
            ["Passport"] = new Dictionary<string, string> { ["es"] = "Pasaporte", ["en"] = "Passport", ["pt"] = "Passaporte" },
            ["ForeignDNI"] = new Dictionary<string, string> { ["es"] = "DNI Extranjero", ["en"] = "Foreign DNI", ["pt"] = "DNI Estrangeiro" },
            ["Other"] = new Dictionary<string, string> { ["es"] = "Otro", ["en"] = "Other", ["pt"] = "Outro" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _biologicalSex =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Male"] = new Dictionary<string, string> { ["es"] = "Masculino", ["en"] = "Male", ["pt"] = "Masculino" },
            ["Female"] = new Dictionary<string, string> { ["es"] = "Femenino", ["en"] = "Female", ["pt"] = "Feminino" },
            ["Other"] = new Dictionary<string, string> { ["es"] = "Otro", ["en"] = "Other", ["pt"] = "Outro" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _skinPhototype =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["TypeI"] = new Dictionary<string, string> { ["es"] = "Fototipo I", ["en"] = "Type I", ["pt"] = "Fototipo I" },
            ["TypeII"] = new Dictionary<string, string> { ["es"] = "Fototipo II", ["en"] = "Type II", ["pt"] = "Fototipo II" },
            ["TypeIII"] = new Dictionary<string, string> { ["es"] = "Fototipo III", ["en"] = "Type III", ["pt"] = "Fototipo III" },
            ["TypeIV"] = new Dictionary<string, string> { ["es"] = "Fototipo IV", ["en"] = "Type IV", ["pt"] = "Fototipo IV" },
            ["TypeV"] = new Dictionary<string, string> { ["es"] = "Fototipo V", ["en"] = "Type V", ["pt"] = "Fototipo V" },
            ["TypeVI"] = new Dictionary<string, string> { ["es"] = "Fototipo VI", ["en"] = "Type VI", ["pt"] = "Fototipo VI" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _visitType =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["FirstConsultation"] = new Dictionary<string, string> { ["es"] = "Primera Consulta", ["en"] = "First Consultation", ["pt"] = "Primeira Consulta" },
            ["FollowUp"] = new Dictionary<string, string> { ["es"] = "Seguimiento", ["en"] = "Follow-Up", ["pt"] = "Acompanhamento" },
            ["Procedure"] = new Dictionary<string, string> { ["es"] = "Procedimiento", ["en"] = "Procedure", ["pt"] = "Procedimento" },
            ["Emergency"] = new Dictionary<string, string> { ["es"] = "Urgencia", ["en"] = "Emergency", ["pt"] = "Emergencia" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _diagnosisType =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Presumptive"] = new Dictionary<string, string> { ["es"] = "Presuntivo", ["en"] = "Presumptive", ["pt"] = "Presuntivo" },
            ["Confirmed"] = new Dictionary<string, string> { ["es"] = "Confirmado", ["en"] = "Confirmed", ["pt"] = "Confirmado" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _diagnosisCategory =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Inflammatory"] = new Dictionary<string, string> { ["es"] = "Inflamatoria", ["en"] = "Inflammatory", ["pt"] = "Inflamatoria" },
            ["Infectious"] = new Dictionary<string, string> { ["es"] = "Infecciosa", ["en"] = "Infectious", ["pt"] = "Infecciosa" },
            ["Autoimmune"] = new Dictionary<string, string> { ["es"] = "Autoinmune", ["en"] = "Autoimmune", ["pt"] = "Autoimune" },
            ["Oncological"] = new Dictionary<string, string> { ["es"] = "Oncologica", ["en"] = "Oncological", ["pt"] = "Oncologica" },
            ["Aesthetic"] = new Dictionary<string, string> { ["es"] = "Estetica", ["en"] = "Aesthetic", ["pt"] = "Estetica" },
            ["Metabolic"] = new Dictionary<string, string> { ["es"] = "Metabolica", ["en"] = "Metabolic", ["pt"] = "Metabolica" },
            ["Genetic"] = new Dictionary<string, string> { ["es"] = "Genetica", ["en"] = "Genetic", ["pt"] = "Genetica" },
            ["Occupational"] = new Dictionary<string, string> { ["es"] = "Laboral", ["en"] = "Occupational", ["pt"] = "Ocupacional" },
            ["Other"] = new Dictionary<string, string> { ["es"] = "Otra", ["en"] = "Other", ["pt"] = "Outra" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _bodyZone =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Face"] = new Dictionary<string, string> { ["es"] = "Cara", ["en"] = "Face", ["pt"] = "Rosto" },
            ["Scalp"] = new Dictionary<string, string> { ["es"] = "Cuero cabelludo", ["en"] = "Scalp", ["pt"] = "Couro cabeludo" },
            ["Neck"] = new Dictionary<string, string> { ["es"] = "Cuello", ["en"] = "Neck", ["pt"] = "Pescoco" },
            ["Chest"] = new Dictionary<string, string> { ["es"] = "Torax", ["en"] = "Chest", ["pt"] = "Torax" },
            ["Back"] = new Dictionary<string, string> { ["es"] = "Espalda", ["en"] = "Back", ["pt"] = "Costas" },
            ["Abdomen"] = new Dictionary<string, string> { ["es"] = "Abdomen", ["en"] = "Abdomen", ["pt"] = "Abdome" },
            ["UpperLimbs"] = new Dictionary<string, string> { ["es"] = "Miembros superiores", ["en"] = "Upper Limbs", ["pt"] = "Membros superiores" },
            ["LowerLimbs"] = new Dictionary<string, string> { ["es"] = "Miembros inferiores", ["en"] = "Lower Limbs", ["pt"] = "Membros inferiores" },
            ["PalmsSoles"] = new Dictionary<string, string> { ["es"] = "Palmas y plantas", ["en"] = "Palms/Soles", ["pt"] = "Palmas/Plantas" },
            ["Nails"] = new Dictionary<string, string> { ["es"] = "Unas", ["en"] = "Nails", ["pt"] = "Unhas" },
            ["Mucosa"] = new Dictionary<string, string> { ["es"] = "Mucosas", ["en"] = "Mucosa", ["pt"] = "Mucosas" },
            ["Genitalia"] = new Dictionary<string, string> { ["es"] = "Genitales", ["en"] = "Genitalia", ["pt"] = "Genitalia" },
            ["Generalised"] = new Dictionary<string, string> { ["es"] = "Generalizado", ["en"] = "Generalised", ["pt"] = "Generalizado" },
            ["Other"] = new Dictionary<string, string> { ["es"] = "Otro", ["en"] = "Other", ["pt"] = "Outro" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _primaryLesion =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Macule"] = new Dictionary<string, string> { ["es"] = "Macula", ["en"] = "Macule", ["pt"] = "Macula" },
            ["Patch"] = new Dictionary<string, string> { ["es"] = "Placa", ["en"] = "Patch", ["pt"] = "Mancha" },
            ["Papule"] = new Dictionary<string, string> { ["es"] = "Papula", ["en"] = "Papule", ["pt"] = "Papula" },
            ["Plaque"] = new Dictionary<string, string> { ["es"] = "Placa", ["en"] = "Plaque", ["pt"] = "Placa" },
            ["Nodule"] = new Dictionary<string, string> { ["es"] = "Nodulo", ["en"] = "Nodule", ["pt"] = "Nodulo" },
            ["Tumor"] = new Dictionary<string, string> { ["es"] = "Tumor", ["en"] = "Tumor", ["pt"] = "Tumor" },
            ["Vesicle"] = new Dictionary<string, string> { ["es"] = "Vesicula", ["en"] = "Vesicle", ["pt"] = "Vesicula" },
            ["Bulla"] = new Dictionary<string, string> { ["es"] = "Ampolla", ["en"] = "Bulla", ["pt"] = "Bolha" },
            ["Pustule"] = new Dictionary<string, string> { ["es"] = "Pustula", ["en"] = "Pustule", ["pt"] = "Pustula" },
            ["Wheal"] = new Dictionary<string, string> { ["es"] = "Habonete", ["en"] = "Wheal", ["pt"] = "Urtica" },
            ["Cyst"] = new Dictionary<string, string> { ["es"] = "Quiste", ["en"] = "Cyst", ["pt"] = "Cisto" },
            ["None"] = new Dictionary<string, string> { ["es"] = "Ninguna", ["en"] = "None", ["pt"] = "Nenhuma" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _secondaryLesion =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Scale"] = new Dictionary<string, string> { ["es"] = "Escama", ["en"] = "Scale", ["pt"] = "Escama" },
            ["Crust"] = new Dictionary<string, string> { ["es"] = "Costra", ["en"] = "Crust", ["pt"] = "Crosta" },
            ["Erosion"] = new Dictionary<string, string> { ["es"] = "Erosion", ["en"] = "Erosion", ["pt"] = "Erosao" },
            ["Excoriation"] = new Dictionary<string, string> { ["es"] = "Excoriacion", ["en"] = "Excoriation", ["pt"] = "Escoriacao" },
            ["Ulcer"] = new Dictionary<string, string> { ["es"] = "Ulcera", ["en"] = "Ulcer", ["pt"] = "Ulcera" },
            ["Fissure"] = new Dictionary<string, string> { ["es"] = "Fisura", ["en"] = "Fissure", ["pt"] = "Fissura" },
            ["Lichenification"] = new Dictionary<string, string> { ["es"] = "Liquenificacion", ["en"] = "Lichenification", ["pt"] = "Liquenificacao" },
            ["Scar"] = new Dictionary<string, string> { ["es"] = "Cicatriz", ["en"] = "Scar", ["pt"] = "Cicatriz" },
            ["Keloid"] = new Dictionary<string, string> { ["es"] = "Queloide", ["en"] = "Keloid", ["pt"] = "Queloides" },
            ["Atrophy"] = new Dictionary<string, string> { ["es"] = "Atrofia", ["en"] = "Atrophy", ["pt"] = "Atrofia" },
            ["Pigmentation"] = new Dictionary<string, string> { ["es"] = "Pigmentacion", ["en"] = "Pigmentation", ["pt"] = "Pigmentacao" },
            ["None"] = new Dictionary<string, string> { ["es"] = "Ninguna", ["en"] = "None", ["pt"] = "Nenhuma" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _distribution =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Localised"] = new Dictionary<string, string> { ["es"] = "Localizada", ["en"] = "Localised", ["pt"] = "Localizada" },
            ["Disseminated"] = new Dictionary<string, string> { ["es"] = "Diseminada", ["en"] = "Disseminated", ["pt"] = "Disseminada" },
            ["Symmetric"] = new Dictionary<string, string> { ["es"] = "Simetrica", ["en"] = "Symmetric", ["pt"] = "Simetrica" },
            ["Asymmetric"] = new Dictionary<string, string> { ["es"] = "Asimetrica", ["en"] = "Asymmetric", ["pt"] = "Assimetrica" },
            ["Dermatomal"] = new Dictionary<string, string> { ["es"] = "Dermatomal", ["en"] = "Dermatomal", ["pt"] = "Dermatomal" },
            ["Linear"] = new Dictionary<string, string> { ["es"] = "Lineal", ["en"] = "Linear", ["pt"] = "Linear" },
            ["Annular"] = new Dictionary<string, string> { ["es"] = "Anular", ["en"] = "Annular", ["pt"] = "Anular" },
            ["Follicular"] = new Dictionary<string, string> { ["es"] = "Folicular", ["en"] = "Follicular", ["pt"] = "Folicular" },
            ["Generalised"] = new Dictionary<string, string> { ["es"] = "Generalizada", ["en"] = "Generalised", ["pt"] = "Generalizada" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _medicationForm =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Cream"] = new Dictionary<string, string> { ["es"] = "Crema", ["en"] = "Cream", ["pt"] = "Creme" },
            ["Ointment"] = new Dictionary<string, string> { ["es"] = "Unguentro", ["en"] = "Ointment", ["pt"] = "Pomada" },
            ["Lotion"] = new Dictionary<string, string> { ["es"] = "Locion", ["en"] = "Lotion", ["pt"] = "Locao" },
            ["Gel"] = new Dictionary<string, string> { ["es"] = "Gel", ["en"] = "Gel", ["pt"] = "Gel" },
            ["Solution"] = new Dictionary<string, string> { ["es"] = "Solucion", ["en"] = "Solution", ["pt"] = "Solucao" },
            ["Foam"] = new Dictionary<string, string> { ["es"] = "Espuma", ["en"] = "Foam", ["pt"] = "Espuma" },
            ["Shampoo"] = new Dictionary<string, string> { ["es"] = "Champu", ["en"] = "Shampoo", ["pt"] = "Xampu" },
            ["Tablet"] = new Dictionary<string, string> { ["es"] = "Comprimido", ["en"] = "Tablet", ["pt"] = "Comprimido" },
            ["Capsule"] = new Dictionary<string, string> { ["es"] = "Capsula", ["en"] = "Capsule", ["pt"] = "Capsula" },
            ["Injection"] = new Dictionary<string, string> { ["es"] = "Inyectable", ["en"] = "Injection", ["pt"] = "Injecao" },
            ["Patch"] = new Dictionary<string, string> { ["es"] = "Parche", ["en"] = "Patch", ["pt"] = "Adesivo" },
            ["Drops"] = new Dictionary<string, string> { ["es"] = "Gotas", ["en"] = "Drops", ["pt"] = "Gotas" },
            ["Powder"] = new Dictionary<string, string> { ["es"] = "Polvo", ["en"] = "Powder", ["pt"] = "Po" },
            ["Spray"] = new Dictionary<string, string> { ["es"] = "Spray", ["en"] = "Spray", ["pt"] = "Spray" },
            ["Syrup"] = new Dictionary<string, string> { ["es"] = "Jarabe", ["en"] = "Syrup", ["pt"] = "Xarope" },
            ["Other"] = new Dictionary<string, string> { ["es"] = "Otro", ["en"] = "Other", ["pt"] = "Outro" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _treatmentRoute =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Topical"] = new Dictionary<string, string> { ["es"] = "Topico", ["en"] = "Topical", ["pt"] = "Topico" },
            ["Oral"] = new Dictionary<string, string> { ["es"] = "Oral", ["en"] = "Oral", ["pt"] = "Oral" },
            ["Injectable"] = new Dictionary<string, string> { ["es"] = "Inyectable", ["en"] = "Injectable", ["pt"] = "Injetavel" },
            ["Intralesional"] = new Dictionary<string, string> { ["es"] = "Intralesional", ["en"] = "Intralesional", ["pt"] = "Intralesional" },
            ["Other"] = new Dictionary<string, string> { ["es"] = "Otro", ["en"] = "Other", ["pt"] = "Outro" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _studyType =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["Biopsy"] = new Dictionary<string, string> { ["es"] = "Biopsia", ["en"] = "Biopsy", ["pt"] = "Biopsia" },
            ["LabTest"] = new Dictionary<string, string> { ["es"] = "Analisis de laboratorio", ["en"] = "Lab Test", ["pt"] = "Exame laboratorial" },
            ["Culture"] = new Dictionary<string, string> { ["es"] = "Cultivo", ["en"] = "Culture", ["pt"] = "Cultura" },
            ["Dermoscopy"] = new Dictionary<string, string> { ["es"] = "Dermoscopia", ["en"] = "Dermoscopy", ["pt"] = "Dermoscopia" },
            ["ImageFile"] = new Dictionary<string, string> { ["es"] = "Imagen clinica", ["en"] = "Clinical image", ["pt"] = "Imagem clinica" },
            ["PatchTest"] = new Dictionary<string, string> { ["es"] = "Test del parche", ["en"] = "Patch Test", ["pt"] = "Teste de contato" },
            ["WoodLamp"] = new Dictionary<string, string> { ["es"] = "Lampara de Wood", ["en"] = "Wood Lamp", ["pt"] = "Lampada de Wood" },
            ["Other"] = new Dictionary<string, string> { ["es"] = "Otro", ["en"] = "Other", ["pt"] = "Outro" },
        };

    private static readonly IReadOnlyDictionary<string, IReadOnlyDictionary<string, string>> _attachmentType =
        new Dictionary<string, IReadOnlyDictionary<string, string>>
        {
            ["ClinicalPhoto"] = new Dictionary<string, string> { ["es"] = "Foto clinica", ["en"] = "Clinical photo", ["pt"] = "Foto clinica" },
            ["ConsentForm"] = new Dictionary<string, string> { ["es"] = "Consentimiento", ["en"] = "Consent form", ["pt"] = "Consentimento" },
            ["ReferralLetter"] = new Dictionary<string, string> { ["es"] = "Carta de derivacion", ["en"] = "Referral letter", ["pt"] = "Carta de encaminhamento" },
            ["ExternalRecord"] = new Dictionary<string, string> { ["es"] = "Registro externo", ["en"] = "External record", ["pt"] = "Registro externo" },
            ["Other"] = new Dictionary<string, string> { ["es"] = "Otro", ["en"] = "Other", ["pt"] = "Outro" },
        };
}