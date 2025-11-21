using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using GoalTrackerApi.DTOs;
using GoalTrackerApi.Models;
using Microsoft.AspNetCore.Identity;

using System.Threading.Tasks;

using System.Threading.Tasks;


namespace GoalTrackerApi.Services
{
    public interface IAuthService
    {
        Task<IdentityResult> RegisterUser(RegisterDto dto);
        Task<AuthLoginResult?> LoginUser(LoginDto dto);
    }

    public class AuthLoginResult
    {
        public string JwtToken { get; set; } = string.Empty;
        public string UserId { get; set; } = string.Empty;
        public string Username { get; set; } = string.Empty;
    }
}

