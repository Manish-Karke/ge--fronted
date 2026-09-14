import { Need } from "../../domain/entities/Need";
import { NeedRepository } from "../../domain/repositories/NeedRepository";
import { RemoteNeedDatasource } from "../datasources/RemoteNeedDatasource";

export class NeedRepositoryImpl implements NeedRepository {
    constructor(private readonly datasource: RemoteNeedDatasource) {}

    async getNeeds(): Promise<Need[]> {
        return this.datasource.getNeeds();
    }

    async getNeedById(id: string): Promise<Need> {
        return this.datasource.getNeedById(id);
    }
}
