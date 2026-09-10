import type { AuthTokenStorage } from "../../../../core/storage/AuthTokenStorage";
import type { AuthSession, AuthUser } from "../../domain/entities/AuthUser";
import type {
    AuthRepository,
    LoginInput,
    RegisterInput,
} from "../../domain/repositories/AuthRepository";
import type { RemoteAuthDatasource } from "../datasources/RemoteAuthDatasource";

export class AuthRepositoryImpl implements AuthRepository {
    constructor(
        private readonly datasource: RemoteAuthDatasource,
        private readonly tokenStorage: AuthTokenStorage,
    ) {}

    async login(input: LoginInput): Promise<AuthSession> {
        const session = await this.datasource.login(input);
        await this.tokenStorage.saveToken(session.token);
        return session;
    }

    async register(input: RegisterInput): Promise<AuthSession> {
        const session = await this.datasource.register(input);
        await this.tokenStorage.saveToken(session.token);
        return session;
    }

    async getCurrentUser(): Promise<AuthUser> {
        return this.datasource.getCurrentUser();
    }

    async logout(): Promise<void> {
        await this.tokenStorage.removeToken();
    }
}
