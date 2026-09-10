import { env } from "../config/env";
import type { AuthTokenStorage } from "../storage/AuthTokenStorage";
export class ApiClient {
    constructor(private readonly tokenStorage: AuthTokenStorage) {}
    async request<T>(path: string, options: RequestInit = {}): Promise<T> {
        const token = await this.tokenStorage.getToken();
        const headers = new Headers(options.headers);
        headers.set("Content-Type", "application/json");
        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }
        const response = await fetch(`${env.API_URL}${path}`, {
            ...options,
            headers,
        });
        const data = await response.json();
        if (!response.ok) {
            const message =
                data?.error?.message ?? data?.message ?? "Request failed";
            throw new Error(message);
        }
        return data as T;
    }
    get<T>(path: string): Promise<T> {
        return this.request<T>(path, {
            method: "GET",
        });
    }
    post<T>(path: string, body?: unknown): Promise<T> {
        return this.request<T>(path, {
            method: "POST",
            body: body === undefined ? undefined : JSON.stringify(body),
        });
    }
    patch<T>(path: string, body?: unknown): Promise<T> {
        return this.request<T>(path, {
            method: "PATCH",
            body: body === undefined ? undefined : JSON.stringify(body),
        });
    }
}
