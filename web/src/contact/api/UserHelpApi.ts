import type {UserHelpDto} from "../dto/UserHelpDto.ts";
import axiosClient from "../../auth/api/axiosClient.ts";

export const UserHelpApi =
    {
    saveUserHelp: async (userHelp: UserHelpDto): Promise<UserHelpDto> => {
        const response = await axiosClient.post<UserHelpDto>("/product/save-user-help", userHelp);
        return response.data;
    }

};