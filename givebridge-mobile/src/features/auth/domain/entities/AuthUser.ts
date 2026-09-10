export type AuthUser = {
    id: string;
    name: string;
    email: string;
    createdAt: string;
    updatedAt: string;
};

export type AuthSession = {
    user: AuthUser;
    token: string;
};