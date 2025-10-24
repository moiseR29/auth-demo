import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { CoreConfigManager } from '@shared/core/ConfigManager';
import { IDontKnow, A_Error } from '@shared/core/common';

class CryptoService {
  generateJWT(payload: IDontKnow): string {
    const { expired, secret } = CoreConfigManager.auth();
    const options: jwt.SignOptions = {
      expiresIn: `${expired}d`,
    };

    return jwt.sign(payload, secret, options);
  }

  generateJWTHash(): string {
    const code = this.generateCode();
    const { expired, secret } = CoreConfigManager.auth();
    const options: jwt.SignOptions = {
      expiresIn: `${expired}d`,
    };

    return jwt.sign(code, secret, options);
  }

  verify(token: string) {
    try {
      const { secret } = CoreConfigManager.auth();
      return jwt.verify(token, secret);
    } catch (error) {
      throw A_Error.CoreError('Token not valid');
    }
  }

  crypt(payload: string, salt?: string): string {
    const { secret } = CoreConfigManager.auth();
    const st = salt ? salt : this.generateCode();
    return crypto
      .createHmac('sha1', `${secret}${st}`)
      .update(payload)
      .digest('hex');
  }

  hash(payload: string): string {
    const { secret } = CoreConfigManager.auth();
    return crypto.createHmac('sha1', secret).update(payload).digest('hex');
  }

  generateCode(bytes = 16): string {
    return crypto.randomBytes(bytes).toString('hex');
  }

  calculateExpiredDays(days: number): number {
    return 1000 * 60 * 60 * 24 * Number(days);
  }
}

const i: CryptoService = new CryptoService();
export { i as CryptoService };
