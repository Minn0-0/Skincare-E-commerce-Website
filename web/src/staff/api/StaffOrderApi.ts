import axiosClient from "../../auth/api/axiosClient.ts";
import type {StaffOrderDto, UserHelpDto} from "../dto/StaffOrderDto.ts";

export const getStaffOrders = async (
    orderStatus?: string,
    paymentStatus?: string,
    paymentMethod?: string
): Promise<StaffOrderDto[]> =>
{
    const response = await axiosClient.get<StaffOrderDto[]>("/product/user-orders", {
        params: {
            orderStatus,
            paymentStatus,
            paymentMethod
        }
    });

    return response.data;
};
export const updateOrderStatus = async (orderId: string, status: string): Promise<void> =>
{
    await axiosClient.put(
        `/product/orders/${orderId}/status?status=${status}`
    );
};

export const getUserHelp = async (): Promise<UserHelpDto[]> => {
    const response = await axiosClient.get<UserHelpDto[]>("/product/user-help");
    return response.data;
};
