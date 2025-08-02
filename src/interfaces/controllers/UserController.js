export function UserController(registerUserUseCase) {
  return {
    async register(req, res) {
      try {
        const user = await registerUserUseCase.execute(req.body);
        res.status(201).json(user);
      } catch (err) {
        res.status(400).json({ error: err.message });
      }
    }
  }
}
