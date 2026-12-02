import { useEffect, useState } from "react";
import { FiEdit2, FiSave, FiLock, FiMapPin, FiPhone, FiMail, FiUser, FiLogOut, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion } from "framer-motion";
import Header from "../public-page/Header";
import Footer from "../public-page/Footer";
import { useOrders, useProfile, useUpdateProfile } from "./hook/useProfile";

export default function UserProfile()
{
    const { data: profile, isLoading: profileLoading } = useProfile();
    const { data: orders, isLoading: ordersLoading } = useOrders();
    const updateProfile = useUpdateProfile();

    const [editing, setEditing] = useState(false);

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [address, setAddress] = useState("");
    const [password, setPassword] = useState("");

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const ordersPerPage = 3;

    useEffect(() =>
    {
        if (profile)
        {
            setUsername(profile.username);
            setEmail(profile.email);
            setPhoneNumber(profile.phoneNumber);
            setAddress(profile.address);
        }
    }, [profile]);

    // Pagination Calculations
    const totalPages = orders ? Math.ceil(orders.length / ordersPerPage) : 0;
    const indexOfLastOrder = currentPage * ordersPerPage;
    const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
    const currentOrders = orders ? orders.slice(indexOfFirstOrder, indexOfLastOrder) : [];

    const handleSave = () =>
    {
        updateProfile.mutate({
            username,
            email,
            phoneNumber,
            address,
            password: password || undefined
        });

        setPassword("");
        setEditing(false);
    };

    const handleLogout = () =>
    {
        // Add your logout cleanup logic here (e.g., clearing tokens, redirecting)
        localStorage.clear();
        window.location.href = "/login";
    };

    if (profileLoading)
    {
        return (
            <>
                <Header />
                <div className="container py-5 text-center text-muted" style={{ minHeight: "60vh", display: "grid", placeItems: "center" }}>
                    <div className="spinner-border" style={{ color: "#B85C6E" }} role="status">
                        <span className="visually-hidden">Loading profile...</span>
                    </div>
                </div>
                <Footer />
            </>
        );
    }

    return (
        <>
            <Header />

            <main className="bg-white min-vh-100 py-5">
                <div className="container py-4">

                    <motion.div
                        className="mb-5 border-bottom pb-4"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0 }}
                    >
                        <h2
                            className="fw-bold display-6 mb-1"
                            style={{
                                fontFamily: "Georgia, serif",
                                color: "#2f2f2f",
                                letterSpacing: "-0.5px"
                            }}
                        >
                            My Profile & Dashboard
                        </h2>

                        <p className="text-muted fs-6 mb-0">
                            Seamlessly manage your personal credentials and track active orders.
                        </p>
                    </motion.div>

                    <div className="row g-4">

                        {/* Profile Section */}
                        <motion.div
                            className="col-lg-5"
                            initial={{ opacity: 0, y: 60 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.2,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                        >

                            <div
                                className="card border-0 shadow-lg h-100 rounded-4 overflow-hidden"
                                style={{ backgroundColor: "#FAF4F3", border: "1px solid rgba(184, 92, 110, 0.1)" }}
                            >
                                <div className="card-body p-4 p-xl-5">

                                    <div className="d-flex justify-content-between align-items-center mb-4">
                                        <h4
                                            className="fw-bold mb-0"
                                            style={{ fontFamily: "Georgia, serif", color: "#333" }}
                                        >
                                            Personal Info
                                        </h4>

                                        {!editing ? (
                                            <button
                                                className="btn btn-sm px-3 rounded-pill fw-semibold shadow-sm transition-all"
                                                onClick={() => setEditing(true)}
                                                style={{
                                                    color: "#B85C6E",
                                                    backgroundColor: "#fff",
                                                    border: "1px solid #B85C6E"
                                                }}
                                            >
                                                <FiEdit2 className="me-1" />
                                                Edit Profile
                                            </button>
                                        ) : (
                                            <button
                                                className="btn btn-sm px-3 rounded-pill text-white fw-semibold shadow-sm"
                                                onClick={handleSave}
                                                disabled={updateProfile.isPending}
                                                style={{
                                                    backgroundColor: "#B85C6E"
                                                }}
                                            >
                                                <FiSave className="me-1" />
                                                {updateProfile.isPending ? "Saving..." : "Save Changes"}
                                            </button>
                                        )}
                                    </div>

                                    {/* Profile Avatar / Initial Badge */}
                                    <div className="text-center mb-4">
                                        <div
                                            className="rounded-circle d-flex align-items-center justify-content-center mx-auto fw-bold shadow-sm"
                                            style={{
                                                width: "90px",
                                                height: "90px",
                                                backgroundColor: "#B85C6E",
                                                color: "white",
                                                fontSize: "2.2rem",
                                                fontFamily: "Georgia, serif",
                                                border: "4px solid #fff"
                                            }}
                                        >
                                            {username?.charAt(0).toUpperCase()}
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase tracking-wider">
                                            <FiUser className="me-2 text-muted" />
                                            Username
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control rounded-3 border-0 shadow-sm bg-white py-2 px-3"
                                            value={username}
                                            disabled={!editing}
                                            onChange={(e) => setUsername(e.target.value)}
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase tracking-wider">
                                            <FiMail className="me-2 text-muted" />
                                            Email Address
                                        </label>
                                        <input
                                            type="email"
                                            className="form-control rounded-3 border-0 shadow-sm bg-white py-2 px-3"
                                            value={email}
                                            disabled={!editing}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase tracking-wider">
                                            <FiPhone className="me-2 text-muted" />
                                            Phone Number
                                        </label>
                                        <input
                                            type="text"
                                            className="form-control rounded-3 border-0 shadow-sm bg-white py-2 px-3"
                                            value={phoneNumber}
                                            disabled={!editing}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                        />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label fw-semibold text-secondary small text-uppercase tracking-wider">
                                            <FiMapPin className="me-2 text-muted" />
                                            Shipping Address
                                        </label>
                                        <textarea
                                            className="form-control rounded-3 border-0 shadow-sm bg-white py-2 px-3"
                                            rows={2}
                                            value={address}
                                            disabled={!editing}
                                            onChange={(e) => setAddress(e.target.value)}
                                        />
                                    </div>

                                    {editing && (
                                        <motion.div
                                            className="mb-3"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: "auto" }}
                                        >
                                            <label className="form-label fw-semibold text-secondary small text-uppercase tracking-wider">
                                                <FiLock className="me-2 text-muted" />
                                                New Password
                                            </label>
                                            <input
                                                type="password"
                                                className="form-control rounded-3 border-0 shadow-sm bg-white py-2 px-3"
                                                placeholder="Leave empty to keep current"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                            />
                                        </motion.div>
                                    )}

                                    {/* Logout Action Button */}
                                    <div className="mt-4 pt-3 border-top border-light">
                                        <button
                                            type="button"
                                            className="btn w-100 rounded-pill py-2 fw-semibold text-danger bg-white border border-danger-subtle shadow-sm d-flex align-items-center justify-content-center transition-all"
                                            onClick={handleLogout}
                                            style={{ transition: "all 0.2s ease" }}
                                        >
                                            <FiLogOut className="me-2" />
                                            Logout
                                        </button>
                                    </div>

                                </div>
                            </div>
                        </motion.div>

                        {/* Orders Section */}
                        <motion.div
                            className="col-lg-7"
                            initial={{ opacity: 0, y: 60 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.7,
                                delay: 0.4,
                                ease: [0.16, 1, 0.3, 1]
                            }}
                        >
                            <div className="card border-0 shadow-lg rounded-4 h-100">
                                <div className="card-body p-4 p-xl-5">
                                    <div className="mb-4">
                                        <h4
                                            className="fw-bold mb-1"
                                            style={{ fontFamily: "Georgia, serif", color: "#333" }}
                                        >
                                            Order History
                                        </h4>
                                        <p className="text-muted small mb-0">
                                            Review your previous purchases, shipment statuses, and summary receipts.
                                        </p>
                                    </div>

                                    {ordersLoading ? (
                                        <div className="text-center py-5 text-muted">
                                            <div className="spinner-border spinner-border-sm me-2" role="status" />
                                            Loading orders...
                                        </div>
                                    ) : !orders || orders.length === 0 ? (
                                        <div className="text-center py-5 bg-light rounded-4 p-4">
                                            <p className="text-muted mb-0">
                                                You haven't placed any orders yet.
                                            </p>
                                        </div>
                                    ) : (
                                        <>
                                            <div className="d-flex flex-column gap-3">

                                                {currentOrders.map((order) => (
                                                    <div
                                                        key={order.id}
                                                        className="border-0 bg-light rounded-4 p-3 shadow-sm transition-all"
                                                    >
                                                        <div className="row g-3 align-items-center">

                                                            <div className="col-md-3">
                                                                {order.image ? (
                                                                    <img
                                                                        src={order.image}
                                                                        alt="Order item"
                                                                        className="rounded-3 w-100 shadow-sm"
                                                                        style={{
                                                                            height: "110px",
                                                                            objectFit: "cover"
                                                                        }}
                                                                    />
                                                                ) : (
                                                                    <div
                                                                        className="rounded-3 d-flex align-items-center justify-content-center bg-white shadow-sm"
                                                                        style={{
                                                                            height: "110px",
                                                                            color: "#B85C6E",
                                                                            fontSize: "0.85rem",
                                                                            fontWeight: 600
                                                                        }}
                                                                    >
                                                                        No Image
                                                                    </div>
                                                                )}
                                                            </div>

                                                            <div className="col-md-9">
                                                                <div className="d-flex justify-content-between align-items-start mb-2">
                                                                    <div>
                                                                        <small className="text-secondary fw-bold d-block">
                                                                            Order #{order.id.slice(0, 8)}
                                                                        </small>
                                                                        <small className="text-muted" style={{ fontSize: "0.75rem" }}>
                                                                            {new Date(order.orderAt).toLocaleDateString()}{" "}
                                                                            {new Date(order.orderAt).toLocaleTimeString([], {
                                                                                hour: "2-digit",
                                                                                minute: "2-digit"
                                                                            })}
                                                                        </small>
                                                                    </div>

                                                                    <span
                                                                        className="badge px-3 py-1 rounded-pill fw-semibold"
                                                                        style={{
                                                                            backgroundColor: "#FDF6F5",
                                                                            color: "#B85C6E",
                                                                            border: "1px solid rgba(184, 92, 110, 0.2)"
                                                                        }}
                                                                    >
                                                                        {order.orderStatus}
                                                                    </span>
                                                                </div>

                                                                <div className="small text-muted mb-1">
                                                                    <strong className="text-dark">Address:</strong> {order.address}
                                                                </div>

                                                                <div className="small text-muted mb-2">
                                                                    <strong className="text-dark">Phone:</strong> {order.phoneNumber}
                                                                </div>

                                                                <div className="d-flex flex-wrap gap-2 mb-2">
                                                                    <span className="badge text-secondary bg-white border px-2 py-1">
                                                                        {order.paymentMethod}
                                                                    </span>
                                                                    <span className="badge text-secondary bg-white border px-2 py-1">
                                                                        Status: {order.paymentStatus}
                                                                    </span>
                                                                </div>

                                                                <div className="d-flex justify-content-between align-items-center pt-2 border-top border-white">
                                                                    <small className="text-muted" style={{ fontSize: "0.75rem" }}>
                                                                        TxID: {order.transactionId || "N/A"}
                                                                    </small>

                                                                    <strong
                                                                        className="fs-6"
                                                                        style={{
                                                                            color: "#B85C6E",
                                                                            fontFamily: "Georgia, serif"
                                                                        }}
                                                                    >
                                                                        ${order.totalAmount.toFixed(2)}
                                                                    </strong>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>

                                            {totalPages > 1 && (
                                                <nav className="d-flex justify-content-center mt-4">
                                                    <ul className="pagination mb-0">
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
                            </div>
                        </motion.div>

                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}