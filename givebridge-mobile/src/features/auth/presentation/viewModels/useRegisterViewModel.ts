import { useState } from "react";
import type { AuthSession } from "../../domain/entities/AuthUser";
import type { RegisterUseCase } from "../../domain/useCases/RegisterUseCase";
type UseRegisterViewModelParams = {
    registerUseCase: RegisterUseCase;
};
function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message;
    }
    return "Something went wrong";
}
export function useRegisterViewModel({
    registerUseCase,
}: UseRegisterViewModelParams) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const register = async (): Promise<AuthSession | null> => {
        if (isLoading) {
            return null;
        }

        try {
            setIsLoading(true);
            setError(null);
            return await registerUseCase.execute({
                name,
                email,
                password,
            });
        } catch (error) {
            setError(getErrorMessage(error));
            return null;
        } finally {
            setIsLoading(false);
        }
    };

    const canSubmit =
        name.trim().length > 0 &&
        email.trim().length > 0 &&
        password.length >= 8 &&
        !isLoading;

    return {
        name,
        email,
        password,
        setName,
        setEmail,
        setPassword,
        isLoading,
        error,
        canSubmit,
        register,
    };
}
