namespace DermaClinic.Web.Domain.ClinicalHistoryAggregate;

public enum DocumentType { CI, Passport, ForeignDNI, Other }
public enum BiologicalSex { Male, Female, Other }
public enum SkinPhototype { TypeI, TypeII, TypeIII, TypeIV, TypeV, TypeVI }
public enum VisitType { FirstConsultation, FollowUp, Procedure, Emergency }
public enum DiagnosisType { Presumptive, Confirmed }
public enum DiagnosisCategory
{
    Inflammatory, Infectious, Autoimmune, Oncological,
    Aesthetic, Metabolic, Genetic, Occupational, Other
}
public enum BodyZone
{
    Face, Scalp, Neck, Chest, Back, Abdomen,
    UpperLimbs, LowerLimbs, PalmsSoles, Nails,
    Mucosa, Genitalia, Generalised, Other
}
public enum PrimaryLesionType
{
    Macule, Patch, Papule, Plaque, Nodule, Tumor,
    Vesicle, Bulla, Pustule, Wheal, Cyst, None
}
public enum SecondaryLesionType
{
    Scale, Crust, Erosion, Excoriation, Ulcer,
    Fissure, Lichenification, Scar, Keloid, Atrophy, Pigmentation, None
}
public enum LesionDistribution
{
    Localised, Disseminated, Symmetric, Asymmetric,
    Dermatomal, Linear, Annular, Follicular, Generalised
}
public enum MedicationForm
{
    Cream, Ointment, Lotion, Gel, Solution, Foam,
    Shampoo, Tablet, Capsule, Injection, Patch, Drops, Powder, Spray, Syrup, Other
}
public enum TreatmentRoute { Topical, Oral, Injectable, Intralesional, Other }
public enum StudyType
{
    Biopsy, LabTest, Culture, Dermoscopy,
    ImageFile, PatchTest, WoodLamp, Other
}
public enum AttachmentType { ClinicalPhoto, ConsentForm, ReferralLetter, ExternalRecord, Other }