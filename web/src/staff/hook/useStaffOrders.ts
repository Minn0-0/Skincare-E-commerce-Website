import {useEffect, useState} from "react";
import {getStaffOrders} from "../api/StaffOrderApi.ts";
import type {StaffOrderDto} from "../dto/StaffOrderDto.ts";

export function useStaffOrders()
{
    const [orders, setOrders] = useState<StaffOrderDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchOrders = async () =>
    {
        try
        {
            setLoading(true);
            const data = await getStaffOrders();
            setOrders(data);
        }
        catch (error)
        {
            console.error("Failed to load staff orders:", error);
            setError("Failed to load orders.");
        }
        finally
        {
            setLoading(false);
        }
    };

    useEffect(() =>
    {
        fetchOrders();
    }, []);

    return {
        orders,
        loading,
        error,
        refetch: fetchOrders
    };
}