import type { AuthRepository } from '@/features/auth/domain/repositories/AuthRepository';

export class RegisterUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(name: string, email: string, password: string) {
    return this.authRepository.register(name, email, password);
  }
}