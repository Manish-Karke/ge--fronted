import type { AuthUser } from '@/features/auth/domain/entities/AuthUser';

export interface RemoteAuthDatasource {
  login(email: string, password: string): Promise<AuthUser>;
  register(name: string, email: string, password: string): Promise<AuthUser>;
  getCurrentUser(): Promise<AuthUser | null>;
}