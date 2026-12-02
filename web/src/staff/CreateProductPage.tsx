import {useNavigate} from "react-router-dom";
import {useEffect, useState} from "react";
import {FiArrowLeft} from "react-icons/fi";
import ProductForm from "./ProductForm.tsx";
import {createProduct, getBrands, getCategories} from "./api/ProductApi.ts";
import {useProductForm} from "./hook/useProductForm.ts";
import type {ProductBrand, ProductCategory} from "./dto/StaffOrderDto.ts";

export default function CreateProductPage()
{
    const navigate = useNavigate();
    const {formData, handleChange} = useProductForm();
    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState<ProductCategory[]>([]);
    const [brands, setBrands] = useState<ProductBrand[]>([]);
    const [error, setError] = useState("");

    useEffect(() =>
    {
        const fetchOptions = async () =>
        {
            try
            {
                const [categoryData, brandData] = await Promise.all([
                    getCategories(),
                    getBrands()
                ]);

                setCategories(categoryData);
                setBrands(brandData);
            }
            catch (error: any)
            {
                console.error("Failed to create product:", error);
                console.error("Backend response:", error.response?.data);
                setError(
                    error.response?.data?.message ||
                    error.response?.data?.error ||
                    "Failed to create product. Please check the console for details."
                );
            }
        };

        fetchOptions();
    }, []);

    const handleSubmit = async (e: React.FormEvent) =>
    {
        e.preventDefault();
        setError("");

        try
        {
            setLoading(true);
            await createProduct(formData);
            navigate("/staff-profile");
        }
        catch (error)
        {
            console.error("Failed to create product:", error);
            setError("Failed to create product. Please check your inputs and try again.");
        }
        finally
        {
            setLoading(false);
        }
    };

    return (
        <section>
            <button
                type="button"
                className="btn btn-link text-dark text-decoration-none px-0 mb-4 ms-3"
                onClick={() => navigate(-1)}
            >
                <FiArrowLeft className="me-2"/>
                Back
            </button>


            {error && (
                <div className="alert alert-danger" role="alert">
                    {error}
                </div>
            )}

            <div
                className="bg-white rounded-4 shadow-sm p-4"
                style={{border: "1px solid #F1E1E3"}}
            >
                <ProductForm
                    formData={formData}
                    handleChange={handleChange}
                    onSubmit={handleSubmit}
                    categories={categories}
                    brands={brands}
                    loading={loading}
                    isEdit={false}
                />
            </div>
        </section>
    );
}