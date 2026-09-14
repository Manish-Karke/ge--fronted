import { useCallback, useEffect, useState } from "react";
import type { GetNeedsUseCase } from "../../domain/useCases/GetNeedsUseCase";
import { Need } from "../../domain/entities/Need";
type Params = {
    getNeedsUseCase: GetNeedsUseCase;
};

export function useHomeViewModel({ getNeedsUseCase }: Params) {
    const [needs, setNeeds] = useState<Need[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const loadNeeds = useCallback(async () => {
        try {
            setError(null);
            const result = await getNeedsUseCase.execute();
            setNeeds(result);
        } catch (error) {
            setError(
                error instanceof Error ? error.message : "Unable to load needs",
            );
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    }, [getNeedsUseCase]);

    useEffect(() => {
        void loadNeeds();
    }, [loadNeeds]);

    const refresh = () => {
        setIsRefreshing(true);
        void loadNeeds();
    };

    return {
        needs,
        isLoading,
        isRefreshing,
        error,
        refresh,
    };
}
