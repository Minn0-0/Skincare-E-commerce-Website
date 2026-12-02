import { useState } from "react";
import {FiSearch, FiSliders, FiCheckCircle, FiAlertCircle, FiChevronLeft, FiChevronRight} from "react-icons/fi";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";
import { useProducts } from "./hook/useProducts.ts";
import { addToCart } from "../cart/api/CartApi.ts";
import { Link } from "react-router-dom";

export default function ProductsPage() {
    const { products, categories, loading, error } = useProducts();

    // Filter states
    const [selectedCategory, setSelectedCategory] = useState("");
    const [searchQuery, setSearchQuery] = useState("");
    const [inStockOnly, setInStockOnly] = useState(false);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const ITEMS_PER_PAGE = 9;

    const filteredProducts = products.filter((product) => {
        const matchesSearch =
            product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory =
            selectedCategory === "" ||
            product.category?.id === selectedCategory;
        const matchesStock =
            !inStockOnly ||
            product.stockStatus === "INSTOCK";
        return matchesSearch && matchesCategory && matchesStock;
    });

    const handleAddToCart = async (productId: string) =>
    {
        try
        {
            await addToCart(productId);
            window.dispatchEvent(new Event("cartUpdated"));
        }
        catch (error)
        {
            console.error("Failed to add product to cart:", error);
        }
    };

    // Reset to page 1 whenever filters change
    const handleFilterChange = (setter: Function, value: any) => {
        setter(value);
        setCurrentPage(1);
    };

    // Calculate pagination slices
    const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentProducts = filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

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
                    
                    .product-name:hover {
                    text-decoration: underline !important;
                     }

                    .animate-slide-up {
                        opacity: 0;
                        animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }

                    /* Staggered delay for products grid to animate them one by one */
                    .product-card-stagger {
                        opacity: 0;
                        animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }

                    .product-card-stagger:nth-child(1) { animation-delay: 0.05s; }
                    .product-card-stagger:nth-child(2) { animation-delay: 0.1s; }
                    .product-card-stagger:nth-child(3) { animation-delay: 0.15s; }
                    .product-card-stagger:nth-child(4) { animation-delay: 0.2s; }
                    .product-card-stagger:nth-child(5) { animation-delay: 0.25s; }
                    .product-card-stagger:nth-child(6) { animation-delay: 0.3s; }
                    .product-card-stagger:nth-child(7) { animation-delay: 0.35s; }
                    .product-card-stagger:nth-child(8) { animation-delay: 0.4s; }
                    .product-card-stagger:nth-child(9) { animation-delay: 0.45s; }
                `}
            </style>

            <Header />
            <main className="py-5" style={{ backgroundColor: "#FDF6F5", minHeight: "80vh" }}>
                <div className="container animate-slide-up">
                    {/* Page Title */}
                    <div className="text-center mb-5">
                        <p className="text-uppercase fw-semibold" style={{ color: "#D4838F", letterSpacing: "2px", fontSize: "0.85rem" }}>
                            ✨ Curated Formulas
                        </p>
                        <h1 className="fw-light text-dark" style={{ fontFamily: "serif" }}>
                            Explore Our <span className="fw-bold" style={{ color: "#B85C6E" }}>Collection</span>
                        </h1>
                    </div>

                    {/* Controls Bar: Search, Category Dropdown Box, and In-Stock Toggle */}
                    <div className="row g-3 align-items-center mb-5 bg-white p-4 rounded-4 shadow-sm border border-light">
                        {/* Search Input */}
                        <div className="col-lg-4">
                            <div className="input-group">
                                <span className="input-group-text bg-transparent border-end-0 text-muted">
                                    <FiSearch size={18} />
                                </span>
                                <input
                                    type="text"
                                    className="form-control border-start-0 shadow-none ps-0"
                                    placeholder="Search products..."
                                    value={searchQuery}
                                    onChange={(e) => handleFilterChange(setSearchQuery, e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Right side: Category Dropdown Box & In-Stock Switch beside each other */}
                        <div className="col-lg-8 d-flex align-items-center justify-content-lg-end gap-4 flex-wrap">
                            {/* Category Box Dropdown */}
                            <div className="dropdown">
                                <button
                                    className="btn bg-white border rounded-pill px-4 py-2 dropdown-toggle d-flex align-items-center gap-2 shadow-sm text-dark"
                                    type="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                    style={{ borderColor: "#E5C1C5", fontSize: "0.9rem" }}
                                >
                                    <span style={{ color: "#B85C6E", fontWeight: "500" }}>
                                        {selectedCategory === ""
                                            ? "All Products"
                                            : categories.find(c => c.id === selectedCategory)?.name || "Select Category"}
                                    </span>
                                </button>
                                <ul className="dropdown-menu shadow border-0 rounded-4 p-2 mt-2" style={{ minWidth: "180px" }}>
                                    <li>
                                        <button
                                            className="dropdown-item rounded-2 py-2 px-3 fw-medium"
                                            type="button"
                                            onClick={() => handleFilterChange(setSelectedCategory, "")}
                                            style={{ color: selectedCategory === "" ? "#B85C6E" : "#333" }}
                                        >
                                            All Products
                                        </button>
                                    </li>
                                    {categories.map((cat) => (
                                        <li key={cat.id}>
                                            <button
                                                className="dropdown-item rounded-2 py-2 px-3"
                                                type="button"
                                                onClick={() => handleFilterChange(setSelectedCategory, cat.id)}
                                                style={{ color: selectedCategory === cat.id ? "#B85C6E" : "#333" }}
                                            >
                                                {cat.name}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* In-Stock On/Off Switch Button */}
                            <div className="form-check form-switch d-inline-flex align-items-center m-0">
                                <input
                                    className="form-check-input shadow-none"
                                    type="checkbox"
                                    role="switch"
                                    id="stockSwitch"
                                    checked={inStockOnly}
                                    onChange={(e) => handleFilterChange(setInStockOnly, e.target.checked)}
                                    style={{ accentColor: "#B85C6E", cursor: "pointer", width: "2.5em", height: "1.25em" }}
                                />
                                <label className="form-check-label ms-2 fw-medium text-secondary" htmlFor="stockSwitch" style={{ fontSize: "0.9rem", cursor: "pointer" }}>
                                    {inStockOnly ? "In Stock Only" : "Show All Stock"}
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* Products Grid */}
                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-5">
                            <FiSliders size={40} className="text-muted mb-3 opacity-50" />
                            <h4 className="text-muted fw-light">No skincare items found matching your filters.</h4>
                            <p className="text-muted small">Try adjusting your search terms or stock preference.</p>
                        </div>
                    ) : (
                        <>
                            <div className="row g-4">
                                {currentProducts.map((product) => (
                                    /* Added product-card-stagger here to cascade the items one by one */
                                    <div key={product.id} className="col-md-6 col-lg-4 product-card-stagger">
                                        <div className="card h-100 border-0 rounded-4 shadow-sm bg-white overflow-hidden position-relative">
                                            {/* Stock Status Badge */}
                                            <div className="position-absolute top-0 end-0 m-3 z-1">
                                                {product.stockStatus === "INSTOCK" ? (
                                                    <span className="badge bg-white text-success border border-success-subtle shadow-sm px-2 py-1 d-flex align-items-center gap-1">
                                                        <FiCheckCircle size={12} /> In Stock
                                                    </span>
                                                ) : (
                                                    <span className="badge bg-white text-danger border border-danger-subtle shadow-sm px-2 py-1 d-flex align-items-center gap-1">
                                                        <FiAlertCircle size={12} /> Out of Stock
                                                    </span>
                                                )}
                                            </div>
                                            {/* Product Image */}
                                            <Link to={`/view-detail/${product.id}`} className="text-decoration-none">
                                                <div className="bg-light text-center overflow-hidden" style={{ height: "260px" }}>
                                                    <img
                                                        src={product.productImage}
                                                        alt={product.name}
                                                        className="w-100 h-100 object-fit-cover"
                                                        style={{ transition: "transform 0.3s ease" }}
                                                        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                                                        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
                                                    />
                                                </div>
                                            </Link>
                                            {/* Card Body */}
                                            <div className="card-body p-4 d-flex flex-column">
                                                <span className="text-uppercase text-muted mb-1" style={{ fontSize: "0.75rem", letterSpacing: "1px" }}>
                                                    {product.category?.name || "Skincare"}
                                                </span>
                                                <Link
                                                    to={`/view-detail/${product.id}`}
                                                    className="text-dark text-decoration-none"
                                                >
                                                    <h5 className="fw-bold mb-2 product-name" style={{ fontFamily: "serif" }}>
                                                        {product.name}
                                                    </h5>
                                                </Link>
                                                <p className="text-muted small mb-3" style={{ flexGrow: 1 }}>
                                                    {product.description}
                                                </p>
                                                <div className="d-flex align-items-center justify-content-between mt-auto pt-3 border-top">
                                                    <span className="fw-bold fs-5" style={{ color: "#B85C6E" }}>
                                                        ${product.price.toFixed(2)}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm rounded-pill px-4 text-white"
                                                        style={{ backgroundColor: "#B85C6E", border: "none" }}
                                                        onClick={() => handleAddToCart(product.id)}
                                                    >
                                                        Add to Cart
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination Controls */}
                            {totalPages > 1 && (
                                <nav className="d-flex justify-content-center mt-5">
                                    <ul className="pagination">
                                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                            <button
                                                className="page-link shadow-none rounded-start-pill px-3"
                                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                                style={{
                                                    color: "#B85C6E",
                                                    borderColor: "#E5C1C5"
                                                }}
                                            >
                                                <FiChevronLeft />
                                            </button>
                                        </li>

                                        {Array.from(
                                            { length: Math.min(5, totalPages) },
                                            (_, index) => {
                                                let startPage = Math.max(1, currentPage - 2);
                                                if (startPage + 4 > totalPages) {
                                                    startPage = Math.max(1, totalPages - 4);
                                                }
                                                const pageNumber = startPage + index;
                                                const isActive = pageNumber === currentPage;
                                                return (
                                                    <li
                                                        key={pageNumber}
                                                        className={`page-item ${isActive ? "active" : ""}`}
                                                    >
                                                        <button
                                                            className="page-link shadow-none px-3"
                                                            onClick={() => setCurrentPage(pageNumber)}
                                                            style={{
                                                                backgroundColor: isActive ? "#B85C6E" : "#ffffff",
                                                                borderColor: "#E5C1C5",
                                                                color: isActive ? "#ffffff" : "#B85C6E",
                                                                fontWeight: isActive ? "bold" : "normal"
                                                            }}
                                                        >
                                                            {pageNumber}
                                                        </button>
                                                    </li>
                                                );
                                            }
                                        )}

                                        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                            <button
                                                className="page-link shadow-none rounded-end-pill px-3"
                                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                                style={{
                                                    color: "#B85C6E",
                                                    borderColor: "#E5C1C5"
                                                }}
                                            >
                                                <FiChevronRight />
                                            </button>
                                        </li>
                                    </ul>
                                </nav>
                            )}
                        </>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
}