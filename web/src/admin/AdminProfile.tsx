import { useEffect, useState } from "react";
import { FiPackage, FiLogOut } from "react-icons/fi";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";
import { useAuthStore } from "../login/hook/useAuthStore.ts";
import type { ProductDto } from "../product/dto/Product.ts";
import AdminStaffSection from "./components/AdminStaffSection";
import AdminCustomersSection from "./components/AdminCustomersSection";

import {
    getStaffOrders,
    getUserHelp,
    updateOrderStatus
} from "../staff/api/StaffOrderApi.ts";
import type {
    StaffOrderDto,
    UserHelpDto
} from "../staff/dto/StaffOrderDto.ts";
import StaffOrdersSection from "../staff/StaffOrdersSection.tsx";
import StaffProductsSection from "../staff/StaffProductsSection.tsx";
import StaffUserHelpSection from "../staff/StaffUserHelpSection.tsx";

export default function AdminProfile() {
    const username = useAuthStore((state) => state.username);

    const [activeTab, setActiveTab] = useState<"orders" | "products" | "userhelp" | "staff" | "customers">("orders");
    const [orders, setOrders] = useState<StaffOrderDto[]>([]);
    const [products, setProducts] = useState<ProductDto[]>([]);
    const [userHelps, setUserHelps] = useState<UserHelpDto[]>([]);
    const [loadingOrders, setLoadingOrders] = useState(true);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [loadingUserHelp, setLoadingUserHelp] = useState(true);
    const [orderStatus, setOrderStatus] = useState("");
    const [paymentStatus, setPaymentStatus] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [error, setError] = useState("");


    useEffect(() => {
        loadOrders();
    }, [orderStatus, paymentStatus, paymentMethod]);

    useEffect(() => {
        loadProducts();
        loadUserHelp();
    }, []);

    const loadOrders = async () => {
        try {
            setLoadingOrders(true);
            const response = await getStaffOrders(
                orderStatus || undefined,
                paymentStatus || undefined,
                paymentMethod || undefined
            );
            setOrders(response);
        } catch (error) {
            console.error("Failed to load orders:", error);
            setError("Failed to load orders.");
        } finally {
            setLoadingOrders(false);
        }
    };

    const loadProducts = async () => {
        try {
            setLoadingProducts(true);
            const response = await fetch("http://localhost:8080/api/product/all");

            if (!response.ok) {
                throw new Error("Failed to load products");
            }

            const data: ProductDto[] = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Failed to load products:", error);
            setError("Failed to load products.");
        } finally {
            setLoadingProducts(false);
        }
    };

    const loadUserHelp = async () => {
        try {
            setLoadingUserHelp(true);
            const response = await getUserHelp();
            setUserHelps(response);
        } catch (error) {
            console.error("Failed to load user help:", error);
            setError("Failed to load user help.");
        } finally {
            setLoadingUserHelp(false);
        }
    };

    const handleUpdateOrderStatus = async (orderId: string, status: string) => {
        try {
            await updateOrderStatus(orderId, status);
            await loadOrders();
        } catch (error) {
            console.error("Failed to update order status:", error);
            setError("Failed to update order status.");
        }
    };

    const handleLogout = () =>
    {
        // Add your logout cleanup logic here (e.g., clearing tokens, redirecting)
        localStorage.clear();
        window.location.href = "/login";
    };

    return (
        <>
            <Header />

            <main
                className="py-5"
                style={{ backgroundColor: "#FDF6F5", minHeight: "80vh" }}
            >
                <div className="container">
                    {/* Header */}
                    <div className="text-center mb-5 position-relative">
                        <div className="position-absolute top-0 end-0">
                            <button
                                type="button"
                                className="btn btn-outline-danger rounded-pill px-3 py-2 small d-flex align-items-center gap-2"
                                onClick={handleLogout}
                                style={{
                                    borderColor: "#D9A6AD",
                                    color: "#B02A37",
                                    backgroundColor: "white"
                                }}
                            >
                                <FiLogOut size={15} />
                                Logout
                            </button>
                        </div>

                        <p
                            className="text-uppercase fw-semibold mb-2"
                            style={{
                                color: "#D4838F",
                                letterSpacing: "2px",
                                fontSize: "0.8rem"
                            }}
                        >
                            Admin Dashboard
                        </p>

                        <h1 className="fw-light text-dark" style={{ fontFamily: "serif" }}>
                            Welcome,{" "}
                            <span className="fw-bold" style={{ color: "#B85C6E" }}>
                                {username}
                            </span>
                        </h1>

                        <p className="text-muted">
                            Manage orders, products, and user help.
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="d-flex justify-content-center mb-4">
                        <div
                            className="bg-white rounded-pill shadow-sm p-1"
                            style={{ border: "1px solid #F0D9DC" }}
                        >
                            <button
                                type="button"
                                className="btn rounded-pill px-4"
                                onClick={() => setActiveTab("orders")}
                                style={{
                                    backgroundColor: activeTab === "orders" ? "#B85C6E" : "transparent",
                                    color: activeTab === "orders" ? "white" : "#555",
                                    border: "none"
                                }}
                            >
                                <FiPackage className="me-2" />
                                Orders
                            </button>

                            <button
                                type="button"
                                className="btn rounded-pill px-4"
                                onClick={() => setActiveTab("products")}
                                style={{
                                    backgroundColor: activeTab === "products" ? "#B85C6E" : "transparent",
                                    color: activeTab === "products" ? "white" : "#555",
                                    border: "none"
                                }}
                            >
                                <FiPackage className="me-2" />
                                Products
                            </button>

                            <button
                                type="button"
                                className="btn rounded-pill px-4"
                                onClick={() => setActiveTab("userhelp")}
                                style={{
                                    backgroundColor: activeTab === "userhelp" ? "#B85C6E" : "transparent",
                                    color: activeTab === "userhelp" ? "white" : "#555",
                                    border: "none"
                                }}
                            >
                                <FiPackage className="me-2" />
                                User Help
                            </button>

                            <button
                                type="button"
                                className="btn rounded-pill px-4"
                                onClick={() => setActiveTab("staff")}
                                style={{
                                    backgroundColor: activeTab === "staff" ? "#B85C6E" : "transparent",
                                    color: activeTab === "staff" ? "white" : "#555",
                                    border: "none"
                                }}
                            >
                                Staff Management
                            </button>

                            <button
                                type="button"
                                className="btn rounded-pill px-4"
                                onClick={() => setActiveTab("customers")}
                                style={{
                                    backgroundColor: activeTab === "customers" ? "#B85C6E" : "transparent",
                                    color: activeTab === "customers" ? "white" : "#555",
                                    border: "none"
                                }}
                            >
                                Customer Management
                            </button>
                        </div>
                    </div>

                    {/* Error Message */}
                    {error && (
                        <div className="alert alert-danger" role="alert">
                            {error}
                        </div>
                    )}

                    {/* Orders */}
                    {activeTab === "orders" && (
                        <StaffOrdersSection
                            orders={orders}
                            loadingOrders={loadingOrders}
                            updateOrderStatus={handleUpdateOrderStatus}
                            orderStatus={orderStatus}
                            paymentStatus={paymentStatus}
                            paymentMethod={paymentMethod}
                            setOrderStatus={setOrderStatus}
                            setPaymentStatus={setPaymentStatus}
                            setPaymentMethod={setPaymentMethod}
                        />
                    )}

                    {/* Products */}
                    {activeTab === "products" && (
                        <StaffProductsSection
                            products={products}
                            loadingProducts={loadingProducts}
                        />
                    )}

                    {/* User Help */}
                    {activeTab === "userhelp" && (
                        <StaffUserHelpSection
                            userHelps={userHelps}
                            loadingUserHelp={loadingUserHelp}
                        />
                    )}

                    {/* Staff Management */}
                    {activeTab === "staff" && <AdminStaffSection />}

                    {/* Customer Management */}
                    {activeTab === "customers" && <AdminCustomersSection />}
                </div>
            </main>

            <Footer />
        </>
    );
}