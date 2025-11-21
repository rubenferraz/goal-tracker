using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GoalTrackerApi.Migrations
{
    /// <inheritdoc />
    public partial class AddProgressSystem : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "EndDate",
                table: "Goals");

            migrationBuilder.RenameColumn(
                name: "StartDate",
                table: "Goals",
                newName: "CreatedAt");

            migrationBuilder.AddColumn<bool>(
                name: "Completed",
                table: "Goals",
                type: "boolean",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Completed",
                table: "Goals");

            migrationBuilder.RenameColumn(
                name: "CreatedAt",
                table: "Goals",
                newName: "StartDate");

            migrationBuilder.AddColumn<DateTime>(
                name: "EndDate",
                table: "Goals",
                type: "timestamp with time zone",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));
        }
    }
}
