using System;
using System.Security.Cryptography;
using System.Threading.Tasks;
using GoalTrackerApi.Models;
using Microsoft.EntityFrameworkCore;

namespace GoalTrackerApi.Services
{
    public class SessionService : ISessionService
    {
        private readonly GoalContext _context;

        public SessionService(GoalContext context)
        {
            _context = context;
        }

        // ------------------------------------------------------------
        // CRIAR TOKEN DE SESSÃO (tipo encpass)
        // ------------------------------------------------------------
        public async Task<string> CreateSessionToken(string userId)
        {
            // Token mais seguro que um GUID:
            var token = Convert.ToBase64String(RandomNumberGenerator.GetBytes(32));

            var session = new SessionToken
            {
                UserId = userId,
                Token = token,
                CreatedAt = DateTime.UtcNow,
                ExpiresAt = DateTime.UtcNow.AddDays(7) // válido por 7 dias
            };

            _context.SessionTokens.Add(session);
            await _context.SaveChangesAsync();

            return token;
        }

        // ------------------------------------------------------------
        // VALIDAR TOKEN DE SESSÃO
        // ------------------------------------------------------------
        public async Task<bool> IsValidSession(string token)
        {
            if (string.IsNullOrWhiteSpace(token))
                return false;

            // Limpeza automática (não obrigatório mas boa prática)
            await CleanupExpiredTokens();

            var session = await _context.SessionTokens
                .FirstOrDefaultAsync(s => s.Token == token);

            if (session == null)
                return false;

            return session.ExpiresAt > DateTime.UtcNow;
        }

        // ------------------------------------------------------------
        // REMOVER TOKENS EXPIRADOS (manutenção)
        // ------------------------------------------------------------
        private async Task CleanupExpiredTokens()
        {
            var expired = await _context.SessionTokens
                .Where(x => x.ExpiresAt <= DateTime.UtcNow)
                .ToListAsync();

            if (expired.Count > 0)
            {
                _context.SessionTokens.RemoveRange(expired);
                await _context.SaveChangesAsync();
            }
        }
    }
}
