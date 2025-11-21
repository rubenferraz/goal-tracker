using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GoalTrackerApi.Migrations
{
    /// <inheritdoc />
    public partial class RemoveUserEmailColumn : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "UserEmail",
                table: "Goals");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "UserEmail",
                table: "Goals",
                type: "text",
                nullable: false,
                defaultValue: "");
        }
    }
}
