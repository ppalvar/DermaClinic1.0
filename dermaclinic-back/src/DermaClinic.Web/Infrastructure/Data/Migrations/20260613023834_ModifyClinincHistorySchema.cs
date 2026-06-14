using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DermaClinic.Web.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class ModifyClinincHistorySchema : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "EditedByUserId",
                table: "Patient",
                type: "integer",
                nullable: true);

            migrationBuilder.AddColumn<int>(
                name: "EditedByUserId",
                table: "MedicalRecord",
                type: "integer",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EditedByUserId",
                table: "Patient");

            migrationBuilder.DropColumn(
                name: "EditedByUserId",
                table: "MedicalRecord");
        }
    }
}
