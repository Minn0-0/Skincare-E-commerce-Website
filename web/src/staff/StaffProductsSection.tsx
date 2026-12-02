import { useState } from "react";
import { FiPlus, FiEdit3, FiChevronLeft, FiChevronRight, FiPackage } from "react-icons/fi";
import type { ProductDto } from "../product/dto/Product.ts";
import {useNavigate} from "react-router-dom";

interface StaffProductsSectionProps {
    products: ProductDto[];
    loadingProducts: boolean;
}

export default function StaffProductsSection({
                                                 products,
                                                 loadingProducts,
                                             }: StaffProductsSectionProps) {
    const [currentPage, setCurrentPage] = useState(1);

    const ITEMS_PER_PAGE = 4;
    const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
    const navigate = useNavigate();

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentProducts = products.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    return (
        <section>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                    <div className="text-uppercase fw-semibold mb-2" style={{color: "#D4838F", letterSpacing: "2px", fontSize: "0.72rem"}}>
                        Inventory
                    </div>

                    <h3 className="fw-light mb-1" style={{fontFamily: "serif", fontSize: "1.8rem"}}>
                        Product Management
                    </h3>

                    <p className="text-muted small mb-0">
                        Add and update GlowSkin products.
                    </p>
                </div>

                <button type="button" className="btn rounded-pill px-4 py-2 text-white shadow-sm" style={{backgroundColor: "#B85C6E", border: "none"}}    onClick={() => navigate("/create-product")} >
                    <FiPlus className="me-2"/>
                    Add Product
                </button>
            </div>

            {loadingProducts ? (
                <div className="bg-white rounded-4 shadow-sm text-center py-5">
                    <div className="spinner-border" style={{color: "#B85C6E"}}/>
                    <p className="text-muted small mt-3 mb-0">
                        Loading products...
                    </p>
                </div>
            ) : products.length === 0 ? (
                <div className="bg-white rounded-4 shadow-sm text-center py-5">
                    <FiPackage size={42} className="mb-3" style={{color: "#D4838F"}}/>

                    <h5 className="fw-light" style={{fontFamily: "serif"}}>
                        No products found
                    </h5>

                    <p className="text-muted small mb-0">
                        Add your first GlowSkin product.
                    </p>
                </div>
            ) : (
                <>
                    {/* Product Table */}
                    <div className="bg-white rounded-4 shadow-sm overflow-hidden" style={{border: "1px solid #F1E1E3"}}>
                        <div className="table-responsive">
                            <table className="table align-middle mb-0" style={{minWidth: "850px"}}>
                                <thead>
                                <tr style={{backgroundColor: "#FDF6F5", borderBottom: "1px solid #F1E1E3"}}>
                                    <th className="px-4 py-3 text-uppercase" style={{fontSize: "0.7rem", letterSpacing: "1px", color: "#8B6B70"}}>
                                        Product
                                    </th>

                                    <th className="py-3 text-uppercase" style={{fontSize: "0.7rem", letterSpacing: "1px", color: "#8B6B70"}}>
                                        Category
                                    </th>

                                    <th className="py-3 text-uppercase" style={{fontSize: "0.7rem", letterSpacing: "1px", color: "#8B6B70"}}>
                                        Brand
                                    </th>

                                    <th className="py-3 text-uppercase" style={{fontSize: "0.7rem", letterSpacing: "1px", color: "#8B6B70"}}>
                                        Price
                                    </th>

                                    <th className="py-3 text-uppercase" style={{fontSize: "0.7rem", letterSpacing: "1px", color: "#8B6B70"}}>
                                        Stock
                                    </th>

                                    <th className="py-3 text-uppercase" style={{fontSize: "0.7rem", letterSpacing: "1px", color: "#8B6B70"}}>
                                        Action
                                    </th>
                                </tr>
                                </thead>

                                <tbody>
                                {currentProducts.map((product) => (
                                    <tr key={product.id} style={{borderBottom: "1px solid #F4EAEB"}}>
                                        {/* Product */}
                                        <td className="px-4 py-3">
                                            <div className="d-flex align-items-center gap-3">
                                                <div className="rounded-3 overflow-hidden flex-shrink-0" style={{width: "62px", height: "62px", backgroundColor: "#FDF6F5", border: "1px solid #F1E1E3"}}>
                                                    <img src={product.productImage} alt={product.name} style={{width: "100%", height: "100%", objectFit: "cover"}}/>
                                                </div>

                                                <div>
                                                    <div className="fw-semibold text-dark" style={{fontSize: "0.92rem"}}>
                                                        {product.name}
                                                    </div>

                                                    <span className="badge rounded-pill mt-1" style={{backgroundColor: "#FDF0F2", color: "#B85C6E", fontWeight: 500, fontSize: "0.68rem"}}>
                                                        {product.skinType}
                                                    </span>
                                                </div>
                                            </div>
                                        </td>

                                        {/* Category */}
                                        <td>
                                            <span className="small text-dark">
                                                {product.category?.name || "-"}
                                            </span>
                                        </td>

                                        {/* Brand */}
                                        <td>
                                            <span className="small text-dark">
                                                {product.brand?.name || "-"}
                                            </span>
                                        </td>

                                        {/* Price */}
                                        <td>
                                            <span className="fw-semibold" style={{color: "#B85C6E"}}>
                                                ${product.price.toFixed(2)}
                                            </span>
                                        </td>

                                        {/* Stock */}
                                        <td>
                                            <div className="d-flex align-items-center gap-2">
                                                <span className="rounded-circle" style={{width: "7px", height: "7px", backgroundColor: product.stockStatus === "INSTOCK" ? "#198754" : "#B02A37"}}/>

                                                <span className={product.stockStatus === "INSTOCK" ? "text-success fw-semibold small" : "text-danger fw-semibold small"}>
                                                    {product.stock_quantity}
                                                </span>
                                            </div>
                                        </td>

                                        {/* Action */}
                                        <td>
                                            <button type="button" className="btn btn-sm rounded-pill px-3" style={{color: "#B85C6E", border: "1px solid #D9A6AD", backgroundColor: "white"}}onClick={() => navigate(`/edit-product/${product.id}`)}>
                                                <FiEdit3 size={13} className="me-1"/>
                                                Edit
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <nav className="d-flex justify-content-center mt-4">
                            <ul className="pagination mb-0">
                                <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                    <button className="page-link shadow-none rounded-start-pill px-3" onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))} style={{color: "#B85C6E", borderColor: "#E5C1C5"}}>
                                        <FiChevronLeft/>
                                    </button>
                                </li>

                                {Array.from({ length: Math.min(5, totalPages) }, (_, index) => {
                                    let startPage = Math.max(1, currentPage - 2);

                                    if (startPage + 4 > totalPages) {
                                        startPage = Math.max(1, totalPages - 4);
                                    }

                                    const pageNumber = startPage + index;
                                    const isActive = pageNumber === currentPage;

                                    return (
                                        <li key={pageNumber} className={`page-item ${isActive ? "active" : ""}`}>
                                            <button className="page-link shadow-none px-3" onClick={() => setCurrentPage(pageNumber)} style={{
                                                backgroundColor: isActive ? "#B85C6E" : "#ffffff",
                                                borderColor: "#E5C1C5",
                                                color: isActive ? "#ffffff" : "#B85C6E",
                                                fontWeight: isActive ? "bold" : "normal",
                                            }}>
                                                {pageNumber}
                                            </button>
                                        </li>
                                    );
                                })}

                                <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                                    <button className="page-link shadow-none rounded-end-pill px-3" onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))} style={{color: "#B85C6E", borderColor: "#E5C1C5"}}>
                                        <FiChevronRight/>
                                    </button>
                                </li>
                            </ul>
                        </nav>
                    )}
                </>
            )}
        </section>
    );
}