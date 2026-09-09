import type { RemoteAuthDatasource } from '@/features/auth/data/datasources/RemoteAuthDatasource';
import type { AuthUser } from '@/features/auth/domain/entities/AuthUser';
import type { AuthRepository } from '@/features/auth/domain/repositories/AuthRepository';

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private readonly datasource: RemoteAuthDatasource) {}

  login(email: string, password: string): Promise<AuthUser> {
    return this.datasource.login(email, password);
  }

  register(name: string, email: string, password: string): Promise<AuthUser> {
    return this.datasource.register(name, email, password);
  }

  getCurrentUser(): Promise<AuthUser | null> {
    return this.datasource.getCurrentUser();
  }
}