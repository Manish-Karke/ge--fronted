import { Need } from "../entities/Need";
import { NeedRepository } from "../repositories/NeedRepository";

export class GetNeedsUseCase {
    constructor(private readonly needRepository: NeedRepository) {}

    async execute(): Promise<Need[]> {
        return this.needRepository.getNeeds();
    }
}
