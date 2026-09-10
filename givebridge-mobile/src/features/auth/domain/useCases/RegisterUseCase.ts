import type { AuthSession } from "../entities/AuthUser";
import type {
    AuthRepository,
    RegisterInput,
} from "../repositories/AuthRepository";

export class RegisterUseCase {
    constructor(private readonly authRepository: AuthRepository) {}

    async execute(input: RegisterInput): Promise<AuthSession> {
        const name = input.name.trim();
        const email = input.email.trim().toLowerCase();
        if (!name) {
            throw new Error("Name is required");
        }
        if (!email) {
            throw new Error("Email is required");
        }
        if (input.password.length < 8) {
            throw new Error("Password must be at least 8 characters");
        }
        return this.authRepository.register({
            name,
            email,
            password: input.password,
        });
    }
}
