using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using System.Threading.Tasks;

namespace GoalTrackerApi.Services
{
    public interface ISessionService
    {
        Task<string> CreateSessionToken(string userId);
        Task<bool> IsValidSession(string token);
    }
}
