// import * as SecureStore from "expo-secure-store";
// const TOKEN_KEY = "givebridge_access_token";

// export interface AuthTokenStorage {
//     getToken(): Promise<string | null>;
//     saveToken(token: string): Promise<void>;
//     removeToken(): Promise<void>;
// }

// export class SecureAuthTokenStorage implements AuthTokenStorage {
//     async getToken(): Promise<string | null> {
//         return SecureStore.getItemAsync(TOKEN_KEY);
//     }
//     async saveToken(token: string): Promise<void> {
//         await SecureStore.setItemAsync(TOKEN_KEY, token);
//     }
//     async removeToken(): Promise<void> {
//         await SecureStore.deleteItemAsync(TOKEN_KEY);
//     }
// }
import { Platform } from "react-native";
import * as SecureStore from "expo-secure-store";

const TOKEN_KEY = "givebridge_access_token";

export interface AuthTokenStorage {
    getToken(): Promise<string | null>;
    saveToken(token: string): Promise<void>;
    removeToken(): Promise<void>;
}

export class SecureAuthTokenStorage
    implements AuthTokenStorage
{
    async getToken(): Promise<string | null> {
        if (Platform.OS === "web") {
            return localStorage.getItem(
                TOKEN_KEY,
            );
        }

        return SecureStore.getItemAsync(
            TOKEN_KEY,
        );
    }

    async saveToken(
        token: string,
    ): Promise<void> {
        if (Platform.OS === "web") {
            localStorage.setItem(
                TOKEN_KEY,
                token,
            );

            return;
        }

        await SecureStore.setItemAsync(
            TOKEN_KEY,
            token,
        );
    }

    async removeToken(): Promise<void> {
        if (Platform.OS === "web") {
            localStorage.removeItem(
                TOKEN_KEY,
            );

            return;
        }

        await SecureStore.deleteItemAsync(
            TOKEN_KEY,
        );
    }
}