import type { AuthRepository } from '@/features/auth/domain/repositories/AuthRepository';
import { GetCurrentUserUseCase } from '@/features/auth/domain/useCases/GetCurrentUserUseCase';
import { LoginUseCase } from '@/features/auth/domain/useCases/LoginUseCase';
import { RegisterUseCase } from '@/features/auth/domain/useCases/RegisterUseCase';

export function createAuthFeature(authRepository: AuthRepository) {
  return {
    login: new LoginUseCase(authRepository),
    register: new RegisterUseCase(authRepository),
    getCurrentUser: new GetCurrentUserUseCase(authRepository),
  };
}