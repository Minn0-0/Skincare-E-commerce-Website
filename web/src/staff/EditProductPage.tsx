import {useEffect, useState} from "react";
import type {Dispatch, FormEvent, SetStateAction} from "react";
import {useNavigate, useParams} from "react-router-dom";
import {FiArrowLeft} from "react-icons/fi";
import ProductForm from "./ProductForm.tsx";
import {getProductById, updateProduct} from "./api/ProductApi.ts";
import {getBrands, getCategories} from "./api/ProductApi.ts";
import {useProductForm} from "./hook/useProductForm.ts";
import type {ProductDto} from "../product/dto/Product.ts";
import type {ProductBrand, ProductCategory} from "./dto/StaffOrderDto.ts";

export default function EditProductPage()
{
    const {id} = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState<ProductDto | null>(null);
    const [categories, setCategories] = useState<ProductCategory[]>([]);
    const [brands, setBrands] = useState<ProductBrand[]>([]);
    const [loadingProduct, setLoadingProduct] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() =>
    {
        if (!id)
        {
            setLoadingProduct(false);
            return;
        }

        const loadData = async () =>
        {
            try
            {
                setLoadingProduct(true);
                setError("");

                const [productData, categoryData, brandData] = await Promise.all([
                    getProductById(id),
                    getCategories(),
                    getBrands()
                ]);

                setProduct(productData);
                setCategories(categoryData);
                setBrands(brandData);
            }
            catch (error)
            {
                console.error("Failed to load product data:", error);
                setError("Failed to load product information.");
            }
            finally
            {
                setLoadingProduct(false);
            }
        };

        void loadData();
    }, [id]);

    if (loadingProduct)
    {
        return (
            <div className="text-center py-5">
                <div className="spinner-border" style={{color: "#B85C6E"}}/>
                <p className="text-muted small mt-3">Loading product...</p>
            </div>
        );
    }

    if (!id || !product)
    {
        return (
            <div className="text-center py-5">
                <h5>{!id ? "Product ID is missing" : error || "Product not found"}</h5>

                <button
                    type="button"
                    className="btn rounded-pill mt-3"
                    style={{backgroundColor: "#B85C6E", color: "white"}}
                    onClick={() => navigate("/staff-profile")}
                >
                    Back to Products
                </button>
            </div>
        );
    }

    return (
        <EditProductForm
            product={product}
            id={id}
            navigate={navigate}
            categories={categories}
            brands={brands}
            loading={loading}
            setLoading={setLoading}
        />
    );
}

interface EditProductFormProps
{
    product: ProductDto;
    id: string;
    navigate: ReturnType<typeof useNavigate>;
    categories: ProductCategory[];
    brands: ProductBrand[];
    loading: boolean;
    setLoading: Dispatch<SetStateAction<boolean>>;
}

function EditProductForm({
                             product,
                             id,
                             navigate,
                             categories,
                             brands,
                             loading,
                             setLoading
                         }: EditProductFormProps)
{
    const {formData, handleChange} = useProductForm(product);
    const [error, setError] = useState("");

    const handleSubmit = async (e: FormEvent) =>
    {
        e.preventDefault();
        setError("");

        try
        {
            setLoading(true);
            await updateProduct(id, formData);
            navigate("/staff-profile");
        }
        catch (error)
        {
            console.error("Failed to update product:", error);
            setError("Failed to update product. Please check your inputs and try again.");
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
                    isEdit={true}
                />
            </div>
        </section>
    );
}