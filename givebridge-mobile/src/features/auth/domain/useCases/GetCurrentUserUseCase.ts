import type { AuthUser } from "../entities/AuthUser";
import type { AuthRepository } from "../repositories/AuthRepository";

export class GetCurrentUserUseCase {
    constructor(private readonly authRepository: AuthRepository) {}

    async execute(): Promise<AuthUser> {
        return this.authRepository.getCurrentUser();
    }
}
