import { Need } from "../entities/Need";
import { NeedRepository } from "../repositories/NeedRepository";

export class GetNeedByIdUseCase {
    constructor(
        private readonly needRepository:
            NeedRepository,
    ) {}

    async execute(
        id: string,
    ): Promise<Need> {
        if (!id.trim()) {
            throw new Error(
                "Need id is required",
            );
        }

        return this.needRepository
            .getNeedById(id);
    }
}