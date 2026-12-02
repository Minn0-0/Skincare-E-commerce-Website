import { useEffect, useState } from "react";
import { FiPackage, FiLogOut } from "react-icons/fi";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";
import { useAuthStore } from "../login/hook/useAuthStore.ts";
import type { ProductDto } from "../product/dto/Product.ts";
import {getStaffOrders, getUserHelp, updateOrderStatus} from "./api/StaffOrderApi.ts";
import type {StaffOrderDto, UserHelpDto} from "./dto/StaffOrderDto.ts";
import StaffOrdersSection from "./StaffOrdersSection.tsx";
import StaffProductsSection from "./StaffProductsSection.tsx";
import StaffUserHelpSection from "./StaffUserHelpSection.tsx";


export default function StaffProfile() {
    const username = useAuthStore((state) => state.username);
    const [activeTab, setActiveTab] = useState<"orders" | "products" | "userhelp">("orders");

    const [orders, setOrders] = useState<StaffOrderDto[]>([]);
    const [products, setProducts] = useState<ProductDto[]>([]);
    const [loadingOrders, setLoadingOrders] = useState(true);
    const [loadingProducts, setLoadingProducts] = useState(true);
    const [orderStatus, setOrderStatus] = useState("");
    const [paymentStatus, setPaymentStatus] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("");
    const [userHelps, setUserHelps] = useState<UserHelpDto[]>([]);
    const [loadingUserHelp, setLoadingUserHelp] = useState(true);

    useEffect(() => {
        loadOrders();
    }, [orderStatus, paymentStatus, paymentMethod]);

    useEffect(() => {
        loadProducts();
    }, []);

    useEffect(() => {
        loadUserHelp();
    }, []);

    const loadUserHelp = async () => {
        try {
            setLoadingUserHelp(true);
            const response = await getUserHelp();
            setUserHelps(response);
        } catch (error) {
            console.error("Failed to load user help:", error);
        } finally {
            setLoadingUserHelp(false);
        }
    };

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
        } finally {
            setLoadingOrders(false);
        }
    };

    const handleLogout = () =>
    {
        // Add your logout cleanup logic here (e.g., clearing tokens, redirecting)
        localStorage.clear();
        window.location.href = "/login";
    };

    const loadProducts = async () => {
        try {
            setLoadingProducts(true);
            const response = await fetch("http://localhost:8080/api/product/all");

            if (!response.ok) throw new Error("Failed to load products");

            const data: ProductDto[] = await response.json();
            setProducts(data);
        } catch (error) {
            console.error("Failed to load products:", error);
        } finally {
            setLoadingProducts(false);
        }
    };

    const handleUpdateOrderStatus = async (orderId: string, status: string) =>
    {
        try
        {
            await updateOrderStatus(orderId, status);
            await loadOrders();
        }
        catch (error)
        {
            console.error("Failed to update order status:", error);
        }
    };

    return (
        <>
            <Header />

            <main className="py-5" style={{backgroundColor: "#FDF6F5", minHeight: "80vh"}}>
                <div className="container">
                    {/* Header */}
                    <div className="text-center mb-5 position-relative">
                        <div className="position-absolute top-0 end-0">
                            <button type="button" className="btn btn-outline-danger rounded-pill px-3 py-2 small d-flex align-items-center gap-2" onClick={handleLogout} style={{borderColor: "#D9A6AD", color: "#B02A37", backgroundColor: "white"}}>
                                <FiLogOut size={15}/>
                                Logout
                            </button>
                        </div>

                        <p className="text-uppercase fw-semibold mb-2" style={{color: "#D4838F", letterSpacing: "2px", fontSize: "0.8rem"}}>
                            Staff Dashboard
                        </p>

                        <h1 className="fw-light text-dark" style={{fontFamily: "serif"}}>
                            Welcome, <span className="fw-bold" style={{color: "#B85C6E"}}>{username}</span>
                        </h1>

                        <p className="text-muted">Manage orders,products and user help.</p>
                    </div>

                    {/* Tabs */}
                    <div className="d-flex justify-content-center mb-4">
                        <div className="bg-white rounded-pill shadow-sm p-1" style={{border: "1px solid #F0D9DC"}}>
                            <button type="button" className="btn rounded-pill px-4" onClick={() => setActiveTab("orders")} style={{backgroundColor: activeTab === "orders" ? "#B85C6E" : "transparent", color: activeTab === "orders" ? "white" : "#555", border: "none"}}>
                                <FiPackage className="me-2"/>
                                Orders
                            </button>

                            <button type="button" className="btn rounded-pill px-4" onClick={() => setActiveTab("products")} style={{backgroundColor: activeTab === "products" ? "#B85C6E" : "transparent", color: activeTab === "products" ? "white" : "#555", border: "none"}}>
                                <FiPackage className="me-2"/>
                                Products
                            </button>

                            <button type="button" className="btn rounded-pill px-4" onClick={() => setActiveTab("userhelp")} style={{backgroundColor: activeTab === "userhelp" ? "#B85C6E" : "transparent", color: activeTab === "userhelp" ? "white" : "#555", border: "none"}}>
                                <FiPackage className="me-2"/>
                                User Help
                            </button>

                        </div>
                    </div>

                    {/* Orders Tab Content */}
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

                    {/* Products Tab Content */}
                    {activeTab === "products" && (
                        <StaffProductsSection
                            products={products}
                            loadingProducts={loadingProducts}
                        />
                    )}

                    {/* User Help Tab Content */}

                    {activeTab === "userhelp" && (
                        <StaffUserHelpSection
                            userHelps={userHelps}
                            loadingUserHelp={loadingUserHelp}
                        />
                    )}
                </div>
            </main>

            <Footer />
        </>
    );
}