import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface AuthState {
    accessToken: string | null;
    refreshToken: string | null;
    username: string | null;
    role: string | null;
    isAuthenticated: boolean;
    setAuth: (accessToken: string, refreshToken: string, username: string, role: string) => void;
    logout: () => void;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set) => ({
            accessToken: null,
            refreshToken: null,
            username: null,
            role: null,
            isAuthenticated: false,
            setAuth: (accessToken, refreshToken, username, role) =>
            {
                set({
                    accessToken,
                    refreshToken,
                    username,
                    role,
                    isAuthenticated: true
                });
            },
            logout: () =>
            {
                set({
                    accessToken: null,
                    refreshToken: null,
                    username: null,
                    role: null,
                    isAuthenticated: false
                });
            }
        }),
        {
            name: "auth-storage"
        }
    )
);