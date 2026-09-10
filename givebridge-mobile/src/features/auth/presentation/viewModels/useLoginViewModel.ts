import { useState } from "react";
import { LoginUseCase } from "../../domain/useCases/LoginUseCase";
import { AuthSession } from "../../domain/entities/AuthUser";

type UseLoginViewModelParams = {
    loginUseCase: LoginUseCase;
};

function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
        return error.message;
    }
    return "Something went wrong";
}
export function useLoginViewModel({ loginUseCase }: UseLoginViewModelParams) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const login = async (): Promise<AuthSession | null> => {
        if (isLoading) {
            return null;
        }

        try {
            setIsLoading(true);
            setError(null);
            return await loginUseCase.execute({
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
        email.trim().length > 0 && password.length > 0 && !isLoading;

    return {
        email,
        password,
        setEmail,
        setPassword,
        isLoading,
        error,
        canSubmit,
        login,
    };
}
