import {useState} from "react";
import type {ProductDto} from "../../product/dto/Product.ts";
import type {ProductRequest} from "../api/ProductApi.ts";

const emptyProduct: ProductRequest = {
    name: "",
    description: "",
    price: 0,
    stock_quantity: 0,
    expiredDate: "",
    skinType: "ALL",
    stockStatus: "INSTOCK",
    productImage: "",
    categoryId: "",
    brandId: ""
};


export const useProductForm = (product?: ProductDto) =>
{
    const [formData, setFormData] = useState<ProductRequest>(
        product
            ? {
                name: product.name,
                description: product.description,
                price: product.price,
                stock_quantity: product.stock_quantity,
                expiredDate: product.expiredDate,
                skinType: product.skinType,
                stockStatus: product.stockStatus,
                productImage: product.productImage,
                categoryId: product.category?.id || "",
                brandId: product.brand?.id || ""
            }
            : emptyProduct
    );

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) =>
    {
        const {name, value} = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]:
                name === "price"
                    ? Number(value)
                    : name === "stock_quantity"
                        ? Number(value)
                        : value
        }));
    };

    return {
        formData,
        setFormData,
        handleChange
    };
};