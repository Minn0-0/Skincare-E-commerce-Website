export interface UserProfileDto
{
    id: string;
    username: string;
    email: string;
    phoneNumber: string;
    address: string;
}

export interface UpdateProfileDto
{
    username: string;
    email: string;
    phoneNumber: string;
    address: string;
    password?: string;
}

export interface UserOrderDto
{
    id: string;
    address: string;
    image: string | null;
    orderStatus: "CANCELLED" | "CONFIRMED" | "DELIVERED" | "PENDING" | "PROCESSING";
    paymentMethod: "AYAPAY" | "CASH_ON_DELIVERY" | "KPAY" | "WAVEPAY";
    paymentStatus: "FAILED" | "PAID" | "PENDING" | "REFUNDED";
    phoneNumber: string;
    totalAmount: number;
    transactionId: string | null;
    orderAt: string;
}