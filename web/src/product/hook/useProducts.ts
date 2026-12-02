import { useEffect, useState } from "react";
import type {ProductDto} from "../dto/Product.ts";
import type {CategoryDto} from "../dto/Category.ts";
import { getCategories, getProducts } from "../api/PrdouctApi.ts";

export function useProducts() {
    const [products, setProducts] = useState<ProductDto[]>([]);
    const [categories, setCategories] = useState<CategoryDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [productsData, categoriesData] = await Promise.all([
                    getProducts(),
                    getCategories()
                ]);

                setProducts(productsData);
                setCategories(categoriesData);
            } catch (error) {
                console.error(error);
                setError("Failed to load products.");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return {
        products,
        categories,
        loading,
        error
    };
}