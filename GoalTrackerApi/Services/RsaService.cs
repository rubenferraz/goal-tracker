using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

using System;
using System.Security.Cryptography;
using System.Text;

namespace GoalTrackerApi.Services
{
    public class RsaService : IRsaService
    {
        private readonly RSA _rsa;

        public RsaService()
        {
            // 2048 bits chega perfeitamente
            _rsa = RSA.Create(2048);
        }

        // devolve a public key em formato PEM
        public string GetPublicKeyPem()
        {
            var publicKey = _rsa.ExportSubjectPublicKeyInfo();
            var base64 = Convert.ToBase64String(publicKey, Base64FormattingOptions.InsertLineBreaks);

            var sb = new StringBuilder();
            sb.AppendLine("-----BEGIN PUBLIC KEY-----");
            sb.AppendLine(base64);
            sb.AppendLine("-----END PUBLIC KEY-----");
            return sb.ToString();
        }

        // recebe o ciphertext (Base64) e devolve a password em texto simples
        public string Decrypt(string base64Cipher)
        {
            var cipherBytes = Convert.FromBase64String(base64Cipher);
            var plainBytes = _rsa.Decrypt(cipherBytes, RSAEncryptionPadding.Pkcs1);
            return Encoding.UTF8.GetString(plainBytes);
        }
    }
}
