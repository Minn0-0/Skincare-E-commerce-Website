import type {ProductDto} from "../dto/Product.ts";
import type {CategoryDto} from "../dto/Category.ts";


const API_URL = "http://localhost:8080/api/product";

export const getProducts = async (): Promise<ProductDto[]> => {
    const response = await fetch(`${API_URL}/all`);

    if (!response.ok) {
        throw new Error("Failed to fetch products");
    }

    return response.json();
};

export const getCategories = async (): Promise<CategoryDto[]> => {
    const response = await fetch(`${API_URL}/categories`);

    if (!response.ok) {
        throw new Error("Failed to fetch categories");
    }

    return response.json();
};