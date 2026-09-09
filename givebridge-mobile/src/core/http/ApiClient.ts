import { env } from '@/core/config/env';

export class ApiClient {
  async request<T>(path: string, options?: RequestInit): Promise<T> {
    const response = await fetch(`${env.apiUrl}${path}`, options);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json() as Promise<T>;
  }
}