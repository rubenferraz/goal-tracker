using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;


using GoalTrackerApi.Models;

public interface ITokenService
{
    string GenerateToken(ApplicationUser user);
}