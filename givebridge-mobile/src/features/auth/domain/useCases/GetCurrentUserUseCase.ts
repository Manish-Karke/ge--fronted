import type { AuthRepository } from '@/features/auth/domain/repositories/AuthRepository';

export class GetCurrentUserUseCase {
  constructor(private readonly authRepository: AuthRepository) {}

  execute() {
    return this.authRepository.getCurrentUser();
  }
}