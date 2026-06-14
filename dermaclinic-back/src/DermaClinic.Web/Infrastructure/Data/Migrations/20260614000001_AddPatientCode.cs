using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DermaClinic.Web.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class AddPatientCode : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            // Add PatientCode column with a default of empty string first
            migrationBuilder.AddColumn<string>(
                name: "PatientCode",
                table: "Patient",
                type: "character varying(12)",
                maxLength: 12,
                nullable: false,
                defaultValue: "");

            // Backfill existing rows with unique codes using postgres random string
            migrationBuilder.Sql(@"
                UPDATE ""Patient""
                SET ""PatientCode"" = 'PAC-' || UPPER(
                    SUBSTRING(
                        MD5(RANDOM()::TEXT || id::TEXT),
                        1, 6
                    )
                )
                WHERE ""PatientCode"" = '';
            ");

            // Add unique index
            migrationBuilder.CreateIndex(
                name: "IX_Patient_PatientCode",
                table: "Patient",
                column: "PatientCode",
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Patient_PatientCode",
                table: "Patient");

            migrationBuilder.DropColumn(
                name: "PatientCode",
                table: "Patient");
        }
    }
}