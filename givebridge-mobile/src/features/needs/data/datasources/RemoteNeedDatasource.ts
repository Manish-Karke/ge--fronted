import type { ApiClient } from "@/core/http/ApiClient";
import type { Need } from "../../domain/entities/Need";

type NeedsResponse = {
    data: Need[];
};
type NeedResponse = {
    data: Need;
};
export class RemoteNeedDatasource {
    constructor(private readonly apiClient: ApiClient) {}
    async getNeeds(): Promise<Need[]> {
        const response = await this.apiClient.get<NeedsResponse>("/needs");
        return response.data;
    }
    async getNeedById(id: string): Promise<Need> {
        const response = await this.apiClient.get<NeedResponse>(`/needs/${id}`);
        return response.data;
    }
}
