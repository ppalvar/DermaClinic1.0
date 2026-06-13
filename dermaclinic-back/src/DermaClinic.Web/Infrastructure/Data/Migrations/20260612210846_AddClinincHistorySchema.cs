using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace DermaClinic.Web.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddClinincHistorySchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "DiagnosisCatalog",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    Name = table.Column<string>(type: "character varying(300)", maxLength: 300, nullable: false),
                    IcdCode = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    Category = table.Column<string>(type: "character varying(30)", maxLength: 30, nullable: false),
                    Description = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_DiagnosisCatalog", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Medication",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    GenericName = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    CommercialName = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true),
                    Form = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    DefaultConcentration = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    IsCompound = table.Column<bool>(type: "boolean", nullable: false),
                    Notes = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    IsActive = table.Column<bool>(type: "boolean", nullable: false, defaultValue: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Medication", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "Patient",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    DocumentNumber = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    DocumentType = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    FullName = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    DateOfBirth = table.Column<DateOnly>(type: "date", nullable: false),
                    BiologicalSex = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: false),
                    Email = table.Column<string>(type: "character varying(254)", maxLength: 254, nullable: true),
                    Phone = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    Address = table.Column<string>(type: "character varying(300)", maxLength: 300, nullable: true),
                    Occupation = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    SkinPhototype = table.Column<string>(type: "character varying(10)", maxLength: 10, nullable: true),
                    ReferredBy = table.Column<string>(type: "character varying(300)", maxLength: 300, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Patient", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "MedicationIngredient",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    MedicationId = table.Column<int>(type: "integer", nullable: false),
                    ActiveSubstance = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Concentration = table.Column<string>(type: "character varying(50)", maxLength: 50, nullable: true),
                    Notes = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MedicationIngredient", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MedicationIngredient_Medication_MedicationId",
                        column: x => x.MedicationId,
                        principalTable: "Medication",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "MedicalRecord",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    PatientId = table.Column<int>(type: "integer", nullable: false),
                    PersonalPathologicalHistory = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true),
                    FamilyDermatologicalHistory = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true),
                    KnownAllergies = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    CurrentMedications = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    IsAtopic = table.Column<bool>(type: "boolean", nullable: false),
                    HasPhotodermatosis = table.Column<bool>(type: "boolean", nullable: false),
                    Smoker = table.Column<bool>(type: "boolean", nullable: false),
                    ConsentSigned = table.Column<bool>(type: "boolean", nullable: false),
                    ConsentDate = table.Column<DateOnly>(type: "date", nullable: true),
                    AdditionalNotes = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MedicalRecord", x => x.Id);
                    table.ForeignKey(
                        name: "FK_MedicalRecord_Patient_PatientId",
                        column: x => x.PatientId,
                        principalTable: "Patient",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Visit",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    MedicalRecordId = table.Column<int>(type: "integer", nullable: false),
                    VisitDate = table.Column<DateOnly>(type: "date", nullable: false),
                    VisitType = table.Column<string>(type: "character varying(30)", maxLength: 30, nullable: false),
                    ChiefComplaint = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: false),
                    SymptomDuration = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    EvolutionNotes = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true),
                    GeneralExamination = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true),
                    DermoscopicFindings = table.Column<string>(type: "character varying(2000)", maxLength: 2000, nullable: true),
                    AssessmentAndPlan = table.Column<string>(type: "character varying(3000)", maxLength: 3000, nullable: true),
                    AttendingDoctorId = table.Column<int>(type: "integer", nullable: false),
                    IsLocked = table.Column<bool>(type: "boolean", nullable: false),
                    LockedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    LockedByUserId = table.Column<int>(type: "integer", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    UpdatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    CreatedByUserId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Visit", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Visit_MedicalRecord_MedicalRecordId",
                        column: x => x.MedicalRecordId,
                        principalTable: "MedicalRecord",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_Visit_User_AttendingDoctorId",
                        column: x => x.AttendingDoctorId,
                        principalTable: "User",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Visit_User_CreatedByUserId",
                        column: x => x.CreatedByUserId,
                        principalTable: "User",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "ComplementaryStudy",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    VisitId = table.Column<int>(type: "integer", nullable: false),
                    StudyType = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Name = table.Column<string>(type: "character varying(300)", maxLength: 300, nullable: false),
                    OrderedDate = table.Column<DateOnly>(type: "date", nullable: true),
                    ResultDate = table.Column<DateOnly>(type: "date", nullable: true),
                    Result = table.Column<string>(type: "character varying(3000)", maxLength: 3000, nullable: true),
                    AttachmentUrl = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    IsAbnormal = table.Column<bool>(type: "boolean", nullable: false),
                    Notes = table.Column<string>(type: "character varying(500)", maxLength: 500, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    CreatedByUserId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ComplementaryStudy", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ComplementaryStudy_User_CreatedByUserId",
                        column: x => x.CreatedByUserId,
                        principalTable: "User",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_ComplementaryStudy_Visit_VisitId",
                        column: x => x.VisitId,
                        principalTable: "Visit",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ExaminationFinding",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    VisitId = table.Column<int>(type: "integer", nullable: false),
                    BodyZone = table.Column<string>(type: "character varying(30)", maxLength: 30, nullable: false),
                    PrimaryLesion = table.Column<string>(type: "character varying(30)", maxLength: 30, nullable: false),
                    SecondaryLesion = table.Column<string>(type: "character varying(30)", maxLength: 30, nullable: false),
                    Color = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    Size = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    Distribution = table.Column<string>(type: "character varying(30)", maxLength: 30, nullable: false),
                    Morphology = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    Surface = table.Column<string>(type: "character varying(100)", maxLength: 100, nullable: true),
                    IsPruriginous = table.Column<bool>(type: "boolean", nullable: false),
                    IsPainful = table.Column<bool>(type: "boolean", nullable: false),
                    Notes = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ExaminationFinding", x => x.Id);
                    table.ForeignKey(
                        name: "FK_ExaminationFinding_Visit_VisitId",
                        column: x => x.VisitId,
                        principalTable: "Visit",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "Treatment",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    VisitId = table.Column<int>(type: "integer", nullable: false),
                    MedicationId = table.Column<int>(type: "integer", nullable: true),
                    FreeTextMedication = table.Column<string>(type: "character varying(300)", maxLength: 300, nullable: true),
                    Dose = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    Frequency = table.Column<string>(type: "character varying(200)", maxLength: 200, nullable: false),
                    DurationDays = table.Column<int>(type: "integer", nullable: true),
                    Route = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    Instructions = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    StartDate = table.Column<DateOnly>(type: "date", nullable: true),
                    EndDate = table.Column<DateOnly>(type: "date", nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    CreatedByUserId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Treatment", x => x.Id);
                    table.ForeignKey(
                        name: "FK_Treatment_Medication_MedicationId",
                        column: x => x.MedicationId,
                        principalTable: "Medication",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Treatment_User_CreatedByUserId",
                        column: x => x.CreatedByUserId,
                        principalTable: "User",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_Treatment_Visit_VisitId",
                        column: x => x.VisitId,
                        principalTable: "Visit",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "VisitDiagnosis",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    VisitId = table.Column<int>(type: "integer", nullable: false),
                    DiagnosisCatalogId = table.Column<int>(type: "integer", nullable: false),
                    DiagnosisType = table.Column<string>(type: "character varying(20)", maxLength: 20, nullable: false),
                    IsPrimary = table.Column<bool>(type: "boolean", nullable: false),
                    Notes = table.Column<string>(type: "character varying(1000)", maxLength: 1000, nullable: true),
                    CreatedAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: false),
                    CreatedByUserId = table.Column<int>(type: "integer", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_VisitDiagnosis", x => x.Id);
                    table.ForeignKey(
                        name: "FK_VisitDiagnosis_DiagnosisCatalog_DiagnosisCatalogId",
                        column: x => x.DiagnosisCatalogId,
                        principalTable: "DiagnosisCatalog",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_VisitDiagnosis_User_CreatedByUserId",
                        column: x => x.CreatedByUserId,
                        principalTable: "User",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                    table.ForeignKey(
                        name: "FK_VisitDiagnosis_Visit_VisitId",
                        column: x => x.VisitId,
                        principalTable: "Visit",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ComplementaryStudy_CreatedByUserId",
                table: "ComplementaryStudy",
                column: "CreatedByUserId");

            migrationBuilder.CreateIndex(
                name: "IX_ComplementaryStudy_VisitId",
                table: "ComplementaryStudy",
                column: "VisitId");

            migrationBuilder.CreateIndex(
                name: "IX_DiagnosisCatalog_IcdCode",
                table: "DiagnosisCatalog",
                column: "IcdCode");

            migrationBuilder.CreateIndex(
                name: "IX_DiagnosisCatalog_Name",
                table: "DiagnosisCatalog",
                column: "Name");

            migrationBuilder.CreateIndex(
                name: "IX_ExaminationFinding_VisitId",
                table: "ExaminationFinding",
                column: "VisitId");

            migrationBuilder.CreateIndex(
                name: "IX_MedicalRecord_PatientId",
                table: "MedicalRecord",
                column: "PatientId",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Medication_GenericName",
                table: "Medication",
                column: "GenericName");

            migrationBuilder.CreateIndex(
                name: "IX_MedicationIngredient_MedicationId",
                table: "MedicationIngredient",
                column: "MedicationId");

            migrationBuilder.CreateIndex(
                name: "IX_Patient_DocumentNumber",
                table: "Patient",
                column: "DocumentNumber",
                unique: true);

            migrationBuilder.CreateIndex(
                name: "IX_Patient_FullName",
                table: "Patient",
                column: "FullName");

            migrationBuilder.CreateIndex(
                name: "IX_Treatment_CreatedByUserId",
                table: "Treatment",
                column: "CreatedByUserId");

            migrationBuilder.CreateIndex(
                name: "IX_Treatment_MedicationId",
                table: "Treatment",
                column: "MedicationId");

            migrationBuilder.CreateIndex(
                name: "IX_Treatment_VisitId",
                table: "Treatment",
                column: "VisitId");

            migrationBuilder.CreateIndex(
                name: "IX_Visit_AttendingDoctorId",
                table: "Visit",
                column: "AttendingDoctorId");

            migrationBuilder.CreateIndex(
                name: "IX_Visit_CreatedByUserId",
                table: "Visit",
                column: "CreatedByUserId");

            migrationBuilder.CreateIndex(
                name: "IX_Visit_MedicalRecordId_VisitDate",
                table: "Visit",
                columns: new[] { "MedicalRecordId", "VisitDate" });

            migrationBuilder.CreateIndex(
                name: "IX_Visit_VisitDate",
                table: "Visit",
                column: "VisitDate");

            migrationBuilder.CreateIndex(
                name: "IX_VisitDiagnosis_CreatedByUserId",
                table: "VisitDiagnosis",
                column: "CreatedByUserId");

            migrationBuilder.CreateIndex(
                name: "IX_VisitDiagnosis_DiagnosisCatalogId",
                table: "VisitDiagnosis",
                column: "DiagnosisCatalogId");

            migrationBuilder.CreateIndex(
                name: "IX_VisitDiagnosis_VisitId",
                table: "VisitDiagnosis",
                column: "VisitId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ComplementaryStudy");

            migrationBuilder.DropTable(
                name: "ExaminationFinding");

            migrationBuilder.DropTable(
                name: "MedicationIngredient");

            migrationBuilder.DropTable(
                name: "Treatment");

            migrationBuilder.DropTable(
                name: "VisitDiagnosis");

            migrationBuilder.DropTable(
                name: "Medication");

            migrationBuilder.DropTable(
                name: "DiagnosisCatalog");

            migrationBuilder.DropTable(
                name: "Visit");

            migrationBuilder.DropTable(
                name: "MedicalRecord");

            migrationBuilder.DropTable(
                name: "Patient");
        }
    }
}
