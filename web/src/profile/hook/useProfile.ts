import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ProfileApi } from "../api/ProfileApi";
import type { UpdateProfileDto } from "../dto/ProfileDto";

export const useProfile = () =>
{
    return useQuery({
        queryKey: ["profile"],
        queryFn: ProfileApi.getProfile
    });
};

export const useOrders = () =>
{
    return useQuery({
        queryKey: ["profile-orders"],
        queryFn: ProfileApi.getOrders
    });
};

export const useUpdateProfile = () =>
{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (profile: UpdateProfileDto) =>
            ProfileApi.updateProfile(profile),

        onSuccess: () =>
        {
            queryClient.invalidateQueries({
                queryKey: ["profile"]
            });
        }
    });
};