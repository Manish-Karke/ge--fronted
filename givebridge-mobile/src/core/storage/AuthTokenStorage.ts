import * as SecureStore from 'expo-secure-store';

const authTokenKey = 'auth_token';

export const AuthTokenStorage = {
  get: () => SecureStore.getItemAsync(authTokenKey),
  set: (token: string) => SecureStore.setItemAsync(authTokenKey, token),
  remove: () => SecureStore.deleteItemAsync(authTokenKey),
};