import type { AuthRepository } from '@/features/auth/domain/repositories/AuthRepository';

export class LoginUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute(email: string, password: string) {
    return this.authRepository.login(email, password);
  }
}