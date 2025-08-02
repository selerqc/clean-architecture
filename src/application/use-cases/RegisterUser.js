export class RegisterUser {
  constructor(userRepo, authService) {
    this.userRepo = userRepo;
    this.authService = authService;
  }

  async execute({ name, email, password }) {
    const existing = await this.userRepo.findByEmail(email);
    if (existing) throw new Error('Email already taken');

    const hashed = await this.authService.hashPassword(password);
    const user = await this.userRepo.create({ name, email, password: hashed });

    return user;
  }
}
