import type { AuthSession, AuthUser } from "../entities/AuthUser";

export type LoginInput = {
    email: string;
    password: string;
};

export type RegisterInput = {
    name: string;
    email: string;
    password: string;
};

export interface AuthRepository {
    login(input: LoginInput): Promise<AuthSession>;
    register(input: RegisterInput): Promise<AuthSession>;
    getCurrentUser(): Promise<AuthUser>;
    logout(): Promise<void>;
}
