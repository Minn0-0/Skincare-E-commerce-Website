import axiosClient from "../../auth/api/axiosClient.ts";
import type {ProductDto} from "../../product/dto/Product.ts";
import type {ProductBrand, ProductCategory} from "../dto/StaffOrderDto.ts";

export interface ProductRequest
{
    name: string;
    description: string;
    price: number;
    stock_quantity: number;
    expiredDate: string;
    skinType: ProductDto["skinType"];
    stockStatus: ProductDto["stockStatus"];
    productImage: string;
    categoryId: string;
    brandId: string;
}

export const getProductById = async (id: string): Promise<ProductDto> =>
{
    const response = await axiosClient.get<ProductDto>(`/product/${id}`);
    return response.data;
};

export const createProduct = async (data: ProductRequest): Promise<ProductDto> =>
{
    const response = await axiosClient.post<ProductDto>("/product", data);
    return response.data;
};

export const updateProduct = async (id: string, data: ProductRequest): Promise<ProductDto> =>
{
    const response = await axiosClient.put<ProductDto>(`/product/${id}`, data);
    return response.data;
};

export const getCategories = async (): Promise<ProductCategory[]> =>
{
    const response = await axiosClient.get<ProductCategory[]>("/product/categories");
    return response.data;
};

export const getBrands = async (): Promise<ProductBrand[]> =>
{
    const response = await axiosClient.get<ProductBrand[]>("/product/brands");
    return response.data;
};