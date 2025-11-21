using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using Microsoft.EntityFrameworkCore;
using GoalTrackerApi.Models;

public class GoalService : IGoalService
{
    private readonly GoalContext _context;

    public GoalService(GoalContext context)
    {
        _context = context;
    }

    public async Task<Goal?> CreateGoal(string userId, Goal goal)
    {
        goal.UserId = userId;
        goal.Progress = 0;
        goal.IsFinished = false;

        _context.Goals.Add(goal);
        await _context.SaveChangesAsync();
        return goal;
    }

    public async Task<Goal?> GetGoal(string userId, int id)
    {
        return await _context.Goals
            .FirstOrDefaultAsync(g => g.Id == id && g.UserId == userId);
    }

    public async Task<List<Goal>> GetGoals(string userId)
    {
        return await _context.Goals
            .Where(g => g.UserId == userId && !g.IsFinished)
            .ToListAsync();
    }

    public async Task<bool> UpdateGoal(string userId, int id, Goal goal)
    {
        var existing = await GetGoal(userId, id);
        if (existing == null) return false;

        existing.Title = goal.Title;
        existing.Description = goal.Description;
        existing.Value = goal.Value;

        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<Goal?> UpdateProgress(string userId, int id, int progress)
    {
        var goal = await GetGoal(userId, id);
        if (goal == null) return null;

        goal.Progress = progress;

        if (goal.Progress >= goal.Value)
        {
            goal.IsFinished = true;
            goal.FinishedAt = DateTime.UtcNow;
        }

        await _context.SaveChangesAsync();
        return goal;
    }

    public async Task<List<Goal>> GetFinishedGoals(string userId)
    {
        return await _context.Goals
            .Where(g => g.UserId == userId && g.IsFinished)
            .OrderByDescending(g => g.FinishedAt)
            .ToListAsync();
    }

    public async Task<bool> DeleteFinishedGoal(string userId, int id)
    {
        var goal = await _context.Goals
            .FirstOrDefaultAsync(g => g.Id == id && g.UserId == userId && g.IsFinished);

        if (goal == null) return false;

        _context.Goals.Remove(goal);
        await _context.SaveChangesAsync();
        return true;
    }

    public async Task<bool> DeleteGoal(string userId, int id)
    {
        var goal = await GetGoal(userId, id);
        if (goal == null) return false;

        _context.Goals.Remove(goal);
        await _context.SaveChangesAsync();
        return true;
    }
}
