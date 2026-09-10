import type { AuthSession } from "../entities/AuthUser";
import type {
    AuthRepository,
    LoginInput,
} from "../repositories/AuthRepository";

export class LoginUseCase {
    constructor(private readonly authRepository: AuthRepository) {}
    async execute(input: LoginInput): Promise<AuthSession> {
        const email = input.email.trim().toLowerCase();
        if (!email) {
            throw new Error("Email is required");
        }
        if (!input.password) {
            throw new Error("Password is required");
        }
        return this.authRepository.login({
            email,
            password: input.password,
        });
    }
}
