using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GoalTrackerApi.Migrations
{
    /// <inheritdoc />
    public partial class AddIsFinishedToGoals : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<bool>(
                name: "IsFinished",
                table: "Goals",
                type: "boolean",
                nullable: false,
                defaultValue: false);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "IsFinished",
                table: "Goals");
        }
    }
}
