import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getCartItems, updateCartItem} from "../../cart/api/CartApi.ts";
import {clearCart} from "../../cart/api/CartApi.ts";

export function useCartItems()
{
    return useQuery({
        queryKey: ["cart"],
        queryFn: getCartItems
    });
}

export const useUpdateCartItem = () =>
{
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({cartItemId, quantity}: {
            cartItemId: string;
            quantity: number;
        }) => updateCartItem(cartItemId, quantity),
        onSuccess: () =>
        {
            queryClient.invalidateQueries({queryKey: ["cart"]});
            queryClient.invalidateQueries({queryKey: ["cart-count"]});
            window.dispatchEvent(new Event("cartUpdated"));
        }
    });
};

export const useClearCart = () =>
{
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: clearCart,
        onSuccess: () =>
        {
            queryClient.invalidateQueries({queryKey: ["cart"]});
            queryClient.invalidateQueries({queryKey: ["cart-count"]});
            window.dispatchEvent(new Event("cartUpdated"));
        }
    });
};