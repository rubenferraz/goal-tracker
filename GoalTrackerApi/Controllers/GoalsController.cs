using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using GoalTrackerApi.Models;

namespace GoalTrackerApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class GoalsController : ControllerBase
    {
        private readonly IGoalService _service;

        public GoalsController(IGoalService service)
        {
            _service = service;
        }

        // ------------------------------------------------------------
        // Obter ID do utilizador a partir do JWT
        // ------------------------------------------------------------
        private string? GetUserId()
        {
            return User.FindFirstValue(ClaimTypes.NameIdentifier);
        }

        // ------------------------------------------------------------
        // Criar meta
        // ------------------------------------------------------------
        [HttpPost]
        public async Task<IActionResult> CreateGoal(Goal goal)
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized();

            var created = await _service.CreateGoal(userId, goal);
            return CreatedAtAction(nameof(GetGoal), new { id = created!.Id }, created);
        }

        // ------------------------------------------------------------
        // Obter meta por ID
        // ------------------------------------------------------------
        [HttpGet("{id}")]
        public async Task<IActionResult> GetGoal(int id)
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized();

            var goal = await _service.GetGoal(userId, id);
            if (goal == null) return NotFound();

            return Ok(goal);
        }

        // ------------------------------------------------------------
        // Obter metas ativas
        // ------------------------------------------------------------
        [HttpGet]
        public async Task<IActionResult> GetGoals()
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized();

            var goals = await _service.GetGoals(userId);
            return Ok(goals);
        }

        // ------------------------------------------------------------
        // Atualizar meta
        // ------------------------------------------------------------
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateGoal(int id, Goal goal)
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized();

            var ok = await _service.UpdateGoal(userId, id, goal);
            if (!ok) return NotFound();

            return NoContent();
        }

        // ------------------------------------------------------------
        // Atualizar progresso
        // ------------------------------------------------------------
        [HttpPut("{id}/progress")]
        public async Task<IActionResult> UpdateProgress(int id, [FromBody] int progress)
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized();

            var updated = await _service.UpdateProgress(userId, id, progress);
            if (updated == null) return NotFound();

            return Ok(updated);
        }

        // ------------------------------------------------------------
        // Histórico de metas concluídas
        // ------------------------------------------------------------
        [HttpGet("finished")]
        public async Task<IActionResult> GetFinishedGoals()
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized();

            var list = await _service.GetFinishedGoals(userId);
            return Ok(list);
        }

        // ------------------------------------------------------------
        // Apagar meta concluída do histórico
        // ------------------------------------------------------------
        [HttpDelete("finished/{id}")]
        public async Task<IActionResult> DeleteFinishedGoal(int id)
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized();

            var ok = await _service.DeleteFinishedGoal(userId, id);
            if (!ok) return NotFound();

            return NoContent();
        }

        // ------------------------------------------------------------
        // Apagar meta ativa
        // ------------------------------------------------------------
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteGoal(int id)
        {
            var userId = GetUserId();
            if (userId == null) return Unauthorized();

            var ok = await _service.DeleteGoal(userId, id);
            if (!ok) return NotFound();

            return NoContent();
        }
    }
}
