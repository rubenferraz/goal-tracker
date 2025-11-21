using System.Threading.Tasks;
using Microsoft.AspNetCore.Identity;
using GoalTrackerApi.DTOs;
using GoalTrackerApi.Models;

namespace GoalTrackerApi.Services
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly ITokenService _tokenService;
        private readonly IRsaService _rsa;

        public AuthService(
            UserManager<ApplicationUser> userManager,
            ITokenService tokenService,
            IRsaService rsa)
        {
            _userManager = userManager;
            _tokenService = tokenService;
            _rsa = rsa;
        }

        public async Task<IdentityResult> RegisterUser(RegisterDto dto)
        {
            var existing = await _userManager.FindByEmailAsync(dto.Email);
            if (existing != null)
                return IdentityResult.Failed(new IdentityError { Description = "E-mail já registado." });

            var user = new ApplicationUser
            {
                Email = dto.Email,
                UserName = dto.Username
            };

            return await _userManager.CreateAsync(user, dto.Password);
        }

        public async Task<AuthLoginResult?> LoginUser(LoginDto dto)
        {
            var user = await _userManager.FindByEmailAsync(dto.Email);
            if (user == null) return null;

            // password vem encriptada em RSA (Base64) → desencriptar
            var plainPassword = _rsa.Decrypt(dto.Password);

            var isValid = await _userManager.CheckPasswordAsync(user, plainPassword);
            if (!isValid) return null;

            var jwt = _tokenService.GenerateToken(user);

            return new AuthLoginResult
            {
                JwtToken = jwt,
                UserId = user.Id,
                Username = user.UserName ?? string.Empty
            };
        }
    }
}
