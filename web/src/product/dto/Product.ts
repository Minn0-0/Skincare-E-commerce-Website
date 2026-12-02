

export interface ProductDto
{
    id: string;
    name: string;
    description: string;
    price: number;
    stock_quantity: number;
    stockStatus: "INSTOCK" | "OUT_OF_STOCK";
    productImage: string;
    category: CategoryDto;
    expiredDate: string;
    skinType: "ALL" | "COMBINATION" | "DRY" | "NORMAL" | "OILY" | "SENSITIVE";
    brand: BrandDto;
}

export interface CategoryDto
{
    id: string;
    name: string;
}

export interface BrandDto
{
    id: string;
    name: string;
    logoUrl: string;
}