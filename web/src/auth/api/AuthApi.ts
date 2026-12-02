
import type { LoginRequestDto } from "../../login/dto/LoginRequestDto.ts";
import axiosClient from "./axiosClient.ts";

export interface LoginResponse {
    accessToken: string;
    refreshToken: string;
}

export const loginApiCall = async (
    request: LoginRequestDto
): Promise<LoginResponse> => {
    const response = await axiosClient.post<LoginResponse>(
        "/auth/login",
        request
    );
    return response.data;
};