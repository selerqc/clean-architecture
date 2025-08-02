import bcrypt from 'bcrypt';
import { IAuthService } from '../../domain/services/IAuthService.js';

export class BcryptAuthService extends IAuthService {
  async hashPassword(password) {
    return await bcrypt.hash(password, 10);
  }

  async comparePasswords(raw, hashed) {
    return await bcrypt.compare(raw, hashed);
  }
}
