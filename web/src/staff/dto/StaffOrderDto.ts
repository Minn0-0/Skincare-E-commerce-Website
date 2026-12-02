export interface StaffOrderItemDto
{
    id: string;
    productName: string;
    productImage: string;
    quantity: number;
    price: number;
    categoryName: string;
    brandName: string;
}

export interface StaffOrderDto
{
    id: string;
    username: string;
    userPhoneNumber: string;
    phoneNumber: string;
    email: string;
    address: string;
    paymentMethod: "WAVEPAY" | "AYAPAY" | "KPAY" | "CASH_ON_DELIVERY";
    transactionId: string;
    image: string;
    totalAmount: number;
    orderStatus: string;
    paymentStatus: string;
    orderAt: string;
    orderItems: StaffOrderItemDto[];
}

export interface UserHelpDto {
    name: string;
    email: string;
    subject: string;
    message: string;
}

export interface ProductCategory
{
    id: string;
    name: string;
}

export interface ProductBrand
{
    id: string;
    name: string;
}