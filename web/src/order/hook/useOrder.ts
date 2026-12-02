import {useMutation, useQuery} from "@tanstack/react-query";
import {OrderApi} from "../api/OrderApi.ts";
import type {CreateOrderDto} from "../dto/OrderDto.ts";

export function useOrders()
{
    return useQuery({
        queryKey: ["orders"],
        queryFn: OrderApi.getOrders
    });
}

export function useCreateOrder()
{
    return useMutation({
        mutationFn: (order: CreateOrderDto) => OrderApi.createOrder(order)
    });
}