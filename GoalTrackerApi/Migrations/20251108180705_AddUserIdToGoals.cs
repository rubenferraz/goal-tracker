using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace GoalTrackerApi.Migrations
{
    /// <inheritdoc />
    public partial class AddUserIdToGoals : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "UserId",
                table: "Goals",
                type: "text",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "UserId",
                table: "Goals");
        }
    }
}
