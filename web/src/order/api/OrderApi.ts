import axiosClient from "../../auth/api/axiosClient.ts";
import type {CreateOrderDto, OrderDto} from "../dto/OrderDto.ts";

export const OrderApi =
    {
        createOrder: async (order: CreateOrderDto): Promise<OrderDto> =>
        {
            const response = await axiosClient.post<OrderDto>("/product/create", order);
            return response.data;
        },

        getOrders: async (): Promise<OrderDto[]> =>
        {
            const response = await axiosClient.get<OrderDto[]>("/product/my-orders");
            return response.data;
        }
    };