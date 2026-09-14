import { ApiClient } from "@/core/http/ApiClient";
import { SecureAuthTokenStorage } from "@/core/storage/AuthTokenStorage";
import { RemoteNeedDatasource } from "../data/datasources/RemoteNeedDatasource";
import { NeedRepositoryImpl } from "../data/repositories/NeedRepositoryImpl";
import { GetNeedsUseCase } from "../domain/useCases/GetNeedsUseCase";
import { GetNeedByIdUseCase } from "../domain/useCases/GetNeedByIdUseCase";

export function createNeedFeature() {
    const tokenStorage = new SecureAuthTokenStorage();
    const apiClient = new ApiClient(tokenStorage);
    const datasource = new RemoteNeedDatasource(apiClient);
    const repository = new NeedRepositoryImpl(datasource);
    const getNeedsUseCase = new GetNeedsUseCase(repository);
    const getNeedByIdUseCase = new GetNeedByIdUseCase(repository);
    return {
        getNeedsUseCase,
        getNeedByIdUseCase,
    };
}

export const needFeature = createNeedFeature();
