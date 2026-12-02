export type PaymentMethod = "WAVEPAY" | "AYAPAY" | "KPAY" | "CASH_ON_DELIVERY";

export interface OrderItemDto
{
    id: string;
    quantity: number;
    price: number;
    product: {
        id: string;
        name: string;
        productImage: string;
    };
}

export interface OrderDto
{
    id: string;
    totalAmount: number;
    address: string;
    transactionId: string;
    image: string;
    paymentMethod: PaymentMethod;
    orderStatus: string;
    paymentStatus: string;
    orderItems: OrderItemDto[];
}

export interface CreateOrderDto
{
    address: string;
    phoneNumber: string;
    paymentMethod: PaymentMethod;
    transactionId?: string;
    image?: string;
}