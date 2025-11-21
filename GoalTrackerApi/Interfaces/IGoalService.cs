using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using GoalTrackerApi.Models;

public interface IGoalService
{
    Task<Goal?> CreateGoal(string userId, Goal goal);
    Task<Goal?> GetGoal(string userId, int id);
    Task<List<Goal>> GetGoals(string userId);
    Task<bool> UpdateGoal(string userId, int id, Goal goal);
    Task<Goal?> UpdateProgress(string userId, int id, int progress);
    Task<List<Goal>> GetFinishedGoals(string userId);
    Task<bool> DeleteFinishedGoal(string userId, int id);
    Task<bool> DeleteGoal(string userId, int id);
}
