import type { Need } from "../entities/Need";

export interface NeedRepository {
    getNeeds(): Promise<Need[]>;
    getNeedById(
        id: string,
    ): Promise<Need>;
}