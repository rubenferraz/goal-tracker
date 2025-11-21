using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace GoalTrackerApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class CategoriesController : ControllerBase
    {
        private readonly ICategoryService _service;

        public CategoriesController(ICategoryService service)
        {
            _service = service;
        }

        // ------------------------------------------------------------
        // Obter ID do utilizador do JWT
        // ------------------------------------------------------------
        private string? GetUserId()
        {
            return User.FindFirstValue(ClaimTypes.NameIdentifier);
        }

        // DTO interno
        public class CreateCategoryDto
        {
            public string Name { get; set; } = string.Empty;
        }

        // ------------------------------------------------------------
        // Criar categoria
        // ------------------------------------------------------------
        [HttpPost]
        public async Task<IActionResult> CreateCategory(CreateCategoryDto dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { error = "O nome da categoria é obrigatório." });

            var userId = GetUserId();
            if (userId == null)
                return Unauthorized();

            var category = await _service.CreateCategory(userId, dto.Name);
            return Ok(category);
        }

        // ------------------------------------------------------------
        // Listar categorias
        // ------------------------------------------------------------
        [HttpGet]
        public async Task<IActionResult> GetCategories()
        {
            var userId = GetUserId();
            if (userId == null)
                return Unauthorized();

            var list = await _service.GetCategories(userId);
            return Ok(list);
        }

        // ------------------------------------------------------------
        // Apagar categoria
        // ------------------------------------------------------------
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCategory(int id)
        {
            var userId = GetUserId();
            if (userId == null)
                return Unauthorized();

            var ok = await _service.DeleteCategory(userId, id);
            if (!ok)
                return NotFound();

            return NoContent();
        }
    }
}
