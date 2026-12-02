import { Link, useNavigate, useParams } from "react-router-dom";
import {
    FiArrowLeft,
    FiCheckCircle,
    FiAlertCircle,
    FiShoppingBag,
    FiPlus,
    FiMinus
} from "react-icons/fi";
import { useState } from "react";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";
import { useProducts } from "./hook/useProducts.ts";
import { addToCart } from "../cart/api/CartApi.ts";
import { useAuthStore } from "../login/hook/useAuthStore.ts";

export default function ProductDetailPage()
{
    const { id } = useParams();
    const navigate = useNavigate();
    const { products, loading, error } = useProducts();
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    const [quantity, setQuantity] = useState(1);

    const product = products.find((item) => item.id === id);

    const handleDecrease = () =>
    {
        setQuantity((current) => Math.max(1, current - 1));
    };

    const handleIncrease = () =>
    {
        if (product)
        {
            setQuantity((current) =>
                Math.min(product.stock_quantity, current + 1)
            );
        }
    };

    const handleAddToCart = async () =>
    {
        if (!isAuthenticated)
        {
            navigate("/login");
            return;
        }

        if (!product)
            return;

        try
        {
            for (let i = 0; i < quantity; i++)
            {
                await addToCart(product.id);
            }

            window.dispatchEvent(new Event("cartUpdated"));
        }
        catch (error)
        {
            console.error("Failed to add product to cart:", error);
        }
    };

    if (loading)
    {
        return (
            <>
                <Header />
                <main
                    className="d-flex justify-content-center align-items-center"
                    style={{
                        backgroundColor: "#FDF6F5",
                        minHeight: "80vh"
                    }}
                >
                    <div className="text-muted">Loading product...</div>
                </main>
                <Footer />
            </>
        );
    }

    if (error || !product)
    {
        return (
            <>
                <Header />
                <main
                    className="text-center py-5"
                    style={{
                        backgroundColor: "#FDF6F5",
                        minHeight: "80vh"
                    }}
                >
                    <h3 className="text-muted">Product not found</h3>

                    <Link
                        to="/products"
                        className="btn rounded-pill text-white mt-3"
                        style={{ backgroundColor: "#B85C6E" }}
                    >
                        Back to Products
                    </Link>
                </main>
                <Footer />
            </>
        );
    }

    return (
        <>
            <style>
                {`
                    @keyframes slideUpFade {
                        0% {
                            opacity: 0;
                            transform: translateY(30px);
                        }

                        100% {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    .animate-slide-up {
                        opacity: 0;
                        animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }

                    .product-image-wrapper {
                        overflow: hidden;
                        cursor: zoom-in;
                    }

                    .product-image {
                        transition: transform 0.6s ease;
                    }

                    .product-image-wrapper:hover .product-image {
                        transform: scale(1.08);
                    }

                    .quantity-btn {
                        width: 38px;
                        height: 38px;
                        border: 1px solid #ddd;
                        background: white;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.2s ease;
                    }

                    .quantity-btn:hover:not(:disabled) {
                        background-color: #FDF6F5;
                        color: #B85C6E;
                        border-color: #D4838F;
                    }

                    .quantity-btn:disabled {
                        opacity: 0.4;
                        cursor: not-allowed;
                    }

                    .product-info-row {
                        border-bottom: 1px solid #f1e7e7;
                    }

                    .product-info-row:last-child {
                        border-bottom: none;
                    }
                `}
            </style>

            <Header />

            <main
                className="py-5"
                style={{
                    backgroundColor: "#FDF6F5",
                    minHeight: "80vh"
                }}
            >
                <div className="container animate-slide-up">

                    {/* Back */}
                    <Link
                        to="/products"
                        className="text-decoration-none text-muted d-inline-flex align-items-center gap-2 mb-4"
                    >
                        <FiArrowLeft />
                        Back to Products
                    </Link>

                    <div className="bg-white rounded-4 shadow-sm overflow-hidden">

                        <div className="row g-0">

                            {/* Product Image */}
                            <div className="col-lg-6 p-3 p-lg-4">

                                <div
                                    className="product-image-wrapper rounded-4 bg-light"
                                    style={{ height: "560px" }}
                                >
                                    <img
                                        src={product.productImage}
                                        alt={product.name}
                                        className="product-image w-100 h-100"
                                        style={{ objectFit: "cover" }}
                                    />
                                </div>
                            </div>

                            {/* Product Information */}
                            <div className="col-lg-6 p-4 p-lg-5">

                                {/* Category */}
                                <div
                                    className="text-uppercase mb-3"
                                    style={{
                                        color: "#D4838F",
                                        letterSpacing: "2px",
                                        fontSize: "0.78rem",
                                        fontWeight: "600"
                                    }}
                                >
                                    {product.category?.name || "Skincare"}
                                </div>

                                {/* Product Name */}
                                <h1
                                    className="text-dark mb-3"
                                    style={{
                                        fontFamily: "serif",
                                        fontSize: "2.8rem",
                                        fontWeight: "400",
                                        lineHeight: "1.15"
                                    }}
                                >
                                    {product.name}
                                </h1>

                                {/* Brand */}
                                {product.brand && (
                                    <div className="d-flex align-items-center gap-2 mb-4">
                                        <span className="text-muted"> by{" "}
                                            <strong className="text-dark">
                                                {product.brand.name}
                                            </strong></span>
                                    </div>
                                )}

                                {/* Price */}
                                <div className="mb-4">
                                    <span
                                        className="fw-bold"
                                        style={{
                                            color: "#B85C6E",
                                            fontSize: "2rem"
                                        }}
                                    >
                                        ${product.price.toFixed(2)}
                                    </span>
                                </div>

                                {/* Description */}
                                <div className="mb-4">
                                    <h6 className="fw-bold mb-2">
                                        About this product
                                    </h6>

                                    <p
                                        className="text-muted mb-0"
                                        style={{ lineHeight: "1.8" }}
                                    >
                                        {product.description}
                                    </p>
                                </div>

                                {/* Product Information */}
                                <div className="border-top border-bottom mb-4">

                                    <div className="product-info-row d-flex justify-content-between py-3">
                                        <span className="text-muted">
                                            Skin Type
                                        </span>

                                        <span className="fw-semibold">
                                            {product.skinType}
                                        </span>
                                    </div>

                                    <div className="product-info-row d-flex justify-content-between py-3">
                                        <span className="text-muted">
                                            Expiration Date
                                        </span>

                                        <span className="fw-semibold">
                                            {product.expiredDate}
                                        </span>
                                    </div>

                                    <div className="product-info-row d-flex justify-content-between py-3">
                                        <span className="text-muted">
                                            Availability
                                        </span>

                                        {product.stockStatus === "INSTOCK" ? (
                                            <span className="text-success d-flex align-items-center gap-1 fw-semibold">
                                                <FiCheckCircle size={15} />
                                                In Stock
                                            </span>
                                        ) : (
                                            <span className="text-danger d-flex align-items-center gap-1 fw-semibold">
                                                <FiAlertCircle size={15} />
                                                Out of Stock
                                            </span>
                                        )}
                                    </div>

                                    <div className="product-info-row d-flex justify-content-between py-3">
                                        <span className="text-muted">
                                            Available Quantity
                                        </span>

                                        <span className="fw-semibold">
                                            {product.stock_quantity}
                                        </span>
                                    </div>

                                </div>

                                {/* Quantity */}
                                {product.stockStatus === "INSTOCK" && (
                                    <div className="mb-4">

                                        <label className="fw-semibold mb-2 d-block">
                                            Quantity
                                        </label>

                                        <div className="d-flex align-items-center">

                                            <button
                                                type="button"
                                                className="quantity-btn rounded-start"
                                                onClick={handleDecrease}
                                                disabled={quantity <= 1}
                                            >
                                                <FiMinus size={15} />
                                            </button>

                                            <div
                                                className="border-top border-bottom d-flex align-items-center justify-content-center fw-semibold"
                                                style={{
                                                    width: "55px",
                                                    height: "38px"
                                                }}
                                            >
                                                {quantity}
                                            </div>

                                            <button
                                                type="button"
                                                className="quantity-btn rounded-end"
                                                onClick={handleIncrease}
                                                disabled={
                                                    quantity >= product.stock_quantity
                                                }
                                            >
                                                <FiPlus size={15} />
                                            </button>

                                        </div>

                                    </div>
                                )}

                                {/* Add To Cart */}
                                <button
                                    type="button"
                                    className="btn w-100 rounded-pill py-3 text-white fw-semibold"
                                    style={{
                                        backgroundColor:
                                            product.stockStatus === "INSTOCK"
                                                ? "#B85C6E"
                                                : "#999",
                                        border: "none"
                                    }}
                                    disabled={
                                        product.stockStatus !== "INSTOCK"
                                    }
                                    onClick={handleAddToCart}
                                >
                                    <FiShoppingBag className="me-2" />

                                    {product.stockStatus === "INSTOCK"
                                        ? `Add ${quantity} to Cart`
                                        : "Out of Stock"}
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}