import { ApiClient } from "../../../core/http/ApiClient";
import { SecureAuthTokenStorage } from "../../../core/storage/AuthTokenStorage";
import { RemoteAuthDatasource } from "../data/datasources/RemoteAuthDatasource";
import { AuthRepositoryImpl } from "../data/repositories/AuthRepositoryImpl";
import { GetCurrentUserUseCase } from "../domain/useCases/GetCurrentUserUseCase";
import { LoginUseCase } from "../domain/useCases/LoginUseCase";
import { LogoutUseCase } from "../domain/useCases/LogOutUsecase";
import { RegisterUseCase } from "../domain/useCases/RegisterUseCase";
export function createAuthFeature() {
    const tokenStorage = new SecureAuthTokenStorage();
    const apiClient = new ApiClient(tokenStorage);
    const authDatasource = new RemoteAuthDatasource(apiClient);
    const authRepository = new AuthRepositoryImpl(authDatasource, tokenStorage);
    const loginUseCase = new LoginUseCase(authRepository);
    const registerUseCase = new RegisterUseCase(authRepository);
    const getCurrentUserUseCase = new GetCurrentUserUseCase(authRepository);
    const logoutUseCase = new LogoutUseCase(authRepository);
    return {
        loginUseCase,
        registerUseCase,
        getCurrentUserUseCase,
        logoutUseCase,
        authRepository,
    };
}
