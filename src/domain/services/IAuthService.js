export class IAuthService {
  async hashPassword(password) { throw new Error('Not implemented'); }
  async comparePasswords(raw, hashed) { throw new Error('Not implemented'); }
}
