import type { ApiClient } from "../../../../core/http/ApiClient";
import type { AuthSession, AuthUser } from "../../domain/entities/AuthUser";
import type {
    LoginInput,
    RegisterInput,
} from "../../domain/repositories/AuthRepository";

type AuthResponse = {
    data: AuthSession;
};

type CurrentUserResponse = {
    data: AuthUser;
};

export class RemoteAuthDatasource {
    constructor(private readonly apiClient: ApiClient) {}

    async login(input: LoginInput): Promise<AuthSession> {
        const response = await this.apiClient.post<AuthResponse>(
            "/auth/login",
            input,
        );

        return response.data;
    }

    async register(input: RegisterInput): Promise<AuthSession> {
        const response = await this.apiClient.post<AuthResponse>(
            "/auth/register",
            input,
        );

        return response.data;
    }

    async getCurrentUser(): Promise<AuthUser> {
        const response =
            await this.apiClient.get<CurrentUserResponse>("/auth/me");

        return response.data;
    }
}
