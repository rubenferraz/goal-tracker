using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using GoalTrackerApi.DTOs;
using GoalTrackerApi.Services;

namespace GoalTrackerApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _auth;
        private readonly ISessionService _session;
        private readonly IRsaService _rsa;

        public AuthController(IAuthService auth, ISessionService session, IRsaService rsa)
        {
            _auth = auth;
            _session = session;
            _rsa = rsa;
        }

        [HttpGet("public-key")]
        [AllowAnonymous]
        public IActionResult GetPublicKey()
        {
            var pem = _rsa.GetPublicKeyPem();
            return Ok(new { key = pem });
        }

        [HttpPost("register")]
        [AllowAnonymous]
        public async Task<IActionResult> Register(RegisterDto dto)
        {
            var result = await _auth.RegisterUser(dto);

            if (!result.Succeeded)
                return BadRequest(result.Errors);

            return Ok(new { message = "Usuário registado com sucesso!" });
        }

        [HttpPost("login")]
        [AllowAnonymous]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            var loginResult = await _auth.LoginUser(dto);

            if (loginResult == null)
                return Unauthorized("Credenciais inválidas.");

            var sessionToken = await _session.CreateSessionToken(loginResult.UserId);

            return Ok(new
            {
                token = loginResult.JwtToken,
                session = sessionToken,
                userId = loginResult.UserId,
                username = loginResult.Username
            });
        }
    }
}
