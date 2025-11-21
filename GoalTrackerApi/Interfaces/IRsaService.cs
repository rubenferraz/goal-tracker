using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using System.Threading.Tasks;

namespace GoalTrackerApi.Services
{
    public interface IRsaService
    {
        string GetPublicKeyPem();
        string Decrypt(string base64Cipher);
    }
}
