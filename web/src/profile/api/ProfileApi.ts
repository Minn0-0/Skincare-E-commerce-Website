import axiosClient from "../../auth/api/axiosClient";
import type { UpdateProfileDto, UserOrderDto, UserProfileDto } from "../dto/ProfileDto";

export const ProfileApi =
    {
        getProfile: async (): Promise<UserProfileDto> =>
        {
            const response = await axiosClient.get<UserProfileDto>("/product/profile");
            return response.data;
        },

        updateProfile: async (profile: UpdateProfileDto): Promise<UserProfileDto> =>
        {
            const response = await axiosClient.put<UserProfileDto>("/product/profile", profile);
            return response.data;
        },

        getOrders: async (): Promise<UserOrderDto[]> =>
        {
            const response = await axiosClient.get<UserOrderDto[]>("/product/orders");
            return response.data;
        }
    };