import axiosClient from "../../auth/api/axiosClient.ts";
import type {CartItemDto} from "../../order/dto/CartItemDto.ts";

export const addToCart = async (productId: string): Promise<void> =>
{
    await axiosClient.post(`/product/add/${productId}`);
};

export const getCartCount = async (): Promise<number> =>
{
    const response = await axiosClient.get<number>("/product/count");
    return response.data;
};

export const getCartItems = async (): Promise<CartItemDto[]> =>
{
    const response = await axiosClient.get<CartItemDto[]>("/product/cart");
    return response.data;
};

export const updateCartItem = async (
    cartItemId: string,
    quantity: number
): Promise<void> =>
{
    await axiosClient.put(
        `/product/cart/${cartItemId}?quantity=${quantity}`
    );
};

export const clearCart= async (): Promise<void> =>
{
    await axiosClient.delete("/product/cart/clear");
}