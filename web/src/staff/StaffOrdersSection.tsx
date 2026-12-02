import {useState} from "react";
import {
    FiCheckCircle,
    FiPackage,
    FiXCircle,
    FiChevronLeft,
    FiChevronRight,
    FiCreditCard,
    FiMapPin,
    FiPhone,
    FiUser,
    FiMail
} from "react-icons/fi";
import type {StaffOrderDto} from "../staff/dto/StaffOrderDto.ts";

interface StaffOrdersSectionProps {
    orders: StaffOrderDto[];
    loadingOrders: boolean;
    updateOrderStatus: (orderId: string, status: string) => void;
    orderStatus: string;
    paymentStatus: string;
    paymentMethod: string;
    setOrderStatus: (value: string) => void;
    setPaymentStatus: (value: string) => void;
    setPaymentMethod: (value: string) => void;
}

export default function StaffOrdersSection({
                                               orders,
                                               loadingOrders,
                                               updateOrderStatus,
                                               orderStatus,
                                               paymentStatus,
                                               paymentMethod,
                                               setOrderStatus,
                                               setPaymentStatus,
                                               setPaymentMethod
                                           }: StaffOrdersSectionProps) {
    const [currentPage, setCurrentPage] = useState(1);

    const ITEMS_PER_PAGE = 4;
    const totalPages = Math.ceil(orders.length / ITEMS_PER_PAGE);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const currentOrders = orders.slice(startIndex, startIndex + ITEMS_PER_PAGE);

    const getBadgeStyle = (status: string) => {
        switch (status) {
            case "PENDING":
                return { backgroundColor: "#FFF3CD", color: "#856404" };
            case "CONFIRMED":
            case "DELIVERED":
                return { backgroundColor: "#D1E7DD", color: "#0F5132" };
            case "PROCESSING":
                return { backgroundColor: "#CFE2FF", color: "#084298" };
            case "CANCELLED":
                return { backgroundColor: "#F8D7DA", color: "#842029" };
            case "REFUNDED":
                return { backgroundColor: "#E2D9F3", color: "#4C2889" }; // Refund အတွက် ခရမ်းရောင်ဖျော့ဖျော့
            default:
                return { backgroundColor: "#E2E3E5", color: "#383D41" };
        }
    };

    return (
        <section>
            {/* Header */}
            <div className="d-flex justify-content-between align-items-end mb-4">
                <div>
                    <div className="text-uppercase fw-semibold mb-2" style={{color: "#D4838F", letterSpacing: "2px", fontSize: "0.72rem"}}>
                        Orders
                    </div>

                    <h3 className="fw-light mb-1" style={{fontFamily: "serif", fontSize: "1.8rem"}}>
                        Customer Orders
                    </h3>

                    <p className="text-muted small mb-0">
                        Check payments and manage pending orders.
                    </p>
                </div>

                <div className="rounded-pill px-3 py-2" style={{backgroundColor: "#FDF0F2", color: "#B85C6E", fontSize: "0.8rem"}}>
                    <FiPackage className="me-2"/>
                    {orders.length} Orders
                </div>
            </div>

            <div className="bg-white rounded-4 shadow-sm p-3 mb-4" style={{border: "1px solid #F1E1E3"}}>
                <div className="row g-3">

                    {/* Order Status */}
                    <div className="col-md-4">
                        <label className="form-label small fw-semibold">
                            Order Status
                        </label>

                        <select
                            className="form-select rounded-pill"
                            value={orderStatus}
                            onChange={(e) => setOrderStatus(e.target.value)}
                        >
                            <option value="">All Order Status</option>
                            <option value="PENDING">Pending</option>
                            <option value="CONFIRMED">Confirmed</option>
                            <option value="PROCESSING">Processing</option>
                            <option value="DELIVERED">Delivered</option>
                            <option value="CANCELLED">Cancelled</option>
                        </select>
                    </div>

                    {/* Payment Status */}
                    <div className="col-md-4">
                        <label className="form-label small fw-semibold">
                            Payment Status
                        </label>

                        <select
                            className="form-select rounded-pill"
                            value={paymentStatus}
                            onChange={(e) => setPaymentStatus(e.target.value)}
                        >
                            <option value="">All Payment Status</option>
                            <option value="PENDING">Pending</option>
                            <option value="PAID">Paid</option>
                            <option value="FAILED">Failed</option>
                            <option value="REFUNDED">Refunded</option>
                        </select>
                    </div>

                    {/* Payment Method */}
                    <div className="col-md-4">
                        <label className="form-label small fw-semibold">
                            Payment Method
                        </label>

                        <select
                            className="form-select rounded-pill"
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                        >
                            <option value="">All Payment Methods</option>
                            <option value="WAVEPAY">WavePay</option>
                            <option value="AYAPAY">AYA Pay</option>
                            <option value="KPAY">KPay</option>
                            <option value="CASH_ON_DELIVERY">Cash on Delivery</option>
                        </select>
                    </div>

                </div>
            </div>

            {loadingOrders ? (
                <div className="bg-white rounded-4 shadow-sm text-center py-5">
                    <div className="spinner-border" style={{color: "#B85C6E"}}/>
                    <p className="text-muted small mt-3 mb-0">
                        Loading customer orders...
                    </p>
                </div>
            ) : orders.length === 0 ? (
                <div className="bg-white rounded-4 shadow-sm text-center py-5">
                    <FiPackage size={42} className="mb-3" style={{color: "#D4838F"}}/>
                    <h5 className="fw-light" style={{fontFamily: "serif"}}>
                        No orders found
                    </h5>
                    <p className="text-muted small mb-0">
                        Customer orders will appear here.
                    </p>
                </div>
            ) : (
                <>
                    <div className="row g-4">
                        {currentOrders.map((order) => (
                            <div key={order.id} className="col-lg-6">
                                <div className="bg-white rounded-4 shadow-sm h-100 overflow-hidden" style={{border: "1px solid #F1E1E3"}}>
                                    {/* Order Header */}
                                    <div className="p-4" style={{backgroundColor: "#FFFAFA", borderBottom: "1px solid #F1E1E3"}}>
                                        <div className="d-flex justify-content-between align-items-start">
                                            <div>
                                                <div className="text-uppercase mb-1" style={{color: "#D4838F", letterSpacing: "1px", fontSize: "0.65rem", fontWeight: 600}}>
                                                    Order
                                                </div>

                                                <h6 className="fw-semibold mb-1" style={{fontSize: "0.82rem", wordBreak: "break-all"}}>
                                                    #{order.id}
                                                </h6>

                                                <span className="text-muted small">
                                                    {new Date(order.orderAt).toLocaleString()}
                                                </span>
                                            </div>
                                            <span
                                                className="badge rounded-pill px-3 py-2"
                                                style={{
                                                    ...getBadgeStyle(order.orderStatus),
                                                    fontSize: "0.7rem"
                                                }}
                                            >
                                                {order.orderStatus}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-4">
                                        {/* Customer Information */}
                                        <div className="mb-4">
                                            <div className="d-flex align-items-center mb-3">
                                                <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{width: "32px", height: "32px", backgroundColor: "#FDF0F2", color: "#B85C6E"}}>
                                                    <FiUser size={15}/>
                                                </div>
                                                <span className="fw-semibold small">
                                                    Customer Information
                                                </span>
                                            </div>

                                            <div className="rounded-3 p-3" style={{backgroundColor: "#FAF7F7"}}>
                                                <div className="d-flex align-items-start mb-2">
                                                    <FiUser size={14} className="text-muted me-2 mt-1"/>
                                                    <div>
                                                        <div className="text-muted" style={{fontSize: "0.68rem"}}>Name</div>
                                                        <div className="small fw-semibold">{order.username}</div>
                                                    </div>
                                                </div>

                                                <div className="d-flex align-items-start mb-2">
                                                    <FiPhone size={14} className="text-muted me-2 mt-1"/>
                                                    <div>
                                                        <div className="text-muted" style={{fontSize: "0.68rem"}}>Phone</div>
                                                        <div className="small">
                                                            {order.phoneNumber} <span className="text-muted">/ register Mob. -</span> {order.userPhoneNumber}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="d-flex align-items-start mb-2">
                                                    <FiMail size={14} className="text-muted me-2 mt-1"/>
                                                    <div>
                                                        <div className="text-muted" style={{fontSize: "0.68rem"}}>Email</div>
                                                        <div className="small">{order.email}</div>
                                                    </div>
                                                </div>

                                                <div className="d-flex align-items-start">
                                                    <FiMapPin size={14} className="text-muted me-2 mt-1"/>
                                                    <div>
                                                        <div className="text-muted" style={{fontSize: "0.68rem"}}>Address</div>
                                                        <div className="small">{order.address}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Payment Information */}
                                        <div className="border-top pt-4 mb-4">
                                            <div className="d-flex align-items-center mb-3">
                                                <div className="rounded-circle d-flex align-items-center justify-content-center me-2" style={{width: "32px", height: "32px", backgroundColor: "#FDF0F2", color: "#B85C6E"}}>
                                                    <FiCreditCard size={15}/>
                                                </div>
                                                <span className="fw-semibold small">
                                                    Payment Information
                                                </span>
                                            </div>

                                            <div className="row g-2">
                                                <div className="col-6">
                                                    <div className="rounded-3 p-3 h-100" style={{backgroundColor: "#FAF7F7"}}>
                                                        <div className="text-muted mb-1" style={{fontSize: "0.68rem"}}>Method</div>
                                                        <div className="small fw-semibold">{order.paymentMethod}</div>
                                                    </div>
                                                </div>

                                                <div className="col-6">
                                                    <div className="rounded-3 p-3 h-100" style={{backgroundColor: "#FAF7F7"}}>
                                                        <div className="text-muted mb-1" style={{fontSize: "0.68rem"}}>Payment Status</div>
                                                        <div className="small fw-semibold" style={{color: order.paymentStatus === "PAID" ? "#198754" : order.paymentStatus === "REFUNDED" ? "#6f42c1" : order.paymentStatus === "FAILED" ? "#B02A37" : "#856404"}}>
                                                            {order.paymentStatus}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            {order.transactionId && (
                                                <div className="rounded-3 p-3 mt-2" style={{backgroundColor: "#FAF7F7"}}>
                                                    <div className="text-muted mb-1" style={{fontSize: "0.68rem"}}>Transaction ID</div>
                                                    <div className="small fw-semibold" style={{wordBreak: "break-all"}}>
                                                        {order.transactionId}
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Payment Screenshot */}
                                        {order.image && order.paymentMethod !== "CASH_ON_DELIVERY" && (
                                            <div className="border-top pt-4 mb-4">
                                                <div className="d-flex justify-content-between align-items-center mb-3">
                                                    <span className="small fw-semibold">Payment Screenshot</span>
                                                    <span className="small" style={{color: "#B85C6E"}}>Click to view</span>
                                                </div>

                                                <button type="button" className="border-0 p-0 w-100 rounded-3 overflow-hidden" data-bs-toggle="modal" data-bs-target={`#screenshot-${order.id}`} style={{backgroundColor: "#F8F8F8"}}>
                                                    <img src={order.image} alt="Payment screenshot" className="img-fluid rounded-3 border" style={{maxHeight: "220px", width: "100%", objectFit: "contain", cursor: "zoom-in"}}/>
                                                </button>

                                                {/* Screenshot Modal */}
                                                <div className="modal fade" id={`screenshot-${order.id}`} tabIndex={-1} aria-hidden="true">
                                                    <div className="modal-dialog modal-dialog-centered modal-xl">
                                                        <div className="modal-content border-0 rounded-4 overflow-hidden">
                                                            <div className="modal-header border-0">
                                                                <h5 className="modal-title fw-light" style={{fontFamily: "serif"}}>
                                                                    Payment Screenshot
                                                                </h5>
                                                                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"/>
                                                            </div>

                                                            <div className="modal-body text-center p-4">
                                                                <img src={order.image} alt="Payment screenshot" className="img-fluid rounded-3" style={{maxHeight: "75vh", maxWidth: "100%", objectFit: "contain"}}/>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Cash on Delivery */}
                                        {order.paymentMethod === "CASH_ON_DELIVERY" && (
                                            <div className="border-top pt-4 mb-4">
                                                <div className="rounded-3 p-3 d-flex align-items-center" style={{backgroundColor: "#FDF6F5", border: "1px solid #F1E1E3"}}>
                                                    <FiPackage size={18} className="me-3" style={{color: "#B85C6E"}}/>
                                                    <div>
                                                        <div className="small text-muted">Payment Method</div>
                                                        <div className="small fw-semibold mt-1">Cash on Delivery</div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}

                                        {/* Order Items */}
                                        <div className="border-top pt-4 mb-4">
                                            <div className="d-flex align-items-center mb-3">
                                                <span className="small fw-semibold">Order Items</span>
                                                <span className="badge rounded-pill ms-2" style={{backgroundColor: "#FDF0F2", color: "#B85C6E"}}>
                                                    {order.orderItems.length}
                                                </span>
                                            </div>

                                            {order.orderItems.map((item) => (
                                                <div key={item.id} className="d-flex align-items-center gap-3 py-3" style={{borderBottom: "1px solid #F4EAEB"}}>
                                                    <div className="rounded-3 overflow-hidden flex-shrink-0" style={{width: "58px", height: "58px", backgroundColor: "#FDF6F5", border: "1px solid #F1E1E3"}}>
                                                        <img src={item.productImage} alt={item.productName} style={{width: "100%", height: "100%", objectFit: "cover"}}/>
                                                    </div>

                                                    <div className="flex-grow-1">
                                                        <div className="fw-semibold small">{item.productName}</div>
                                                        <div className="text-muted mt-1" style={{fontSize: "0.72rem"}}>
                                                            {item.categoryName} · {item.brandName}
                                                        </div>
                                                        <div className="text-muted mt-1" style={{fontSize: "0.72rem"}}>
                                                            Quantity: {item.quantity}
                                                        </div>
                                                    </div>

                                                    <div className="text-end">
                                                        <div className="fw-semibold small" style={{color: "#B85C6E"}}>
                                                            ${item.price.toFixed(2)}
                                                        </div>
                                                        <div className="text-muted" style={{fontSize: "0.7rem"}}>
                                                            × {item.quantity}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Total */}
                                        <div className="rounded-3 p-3 mb-4 d-flex justify-content-between align-items-center" style={{backgroundColor: "#FDF6F5", border: "1px solid #F1E1E3"}}>
                                            <span className="small fw-semibold">Total Amount</span>
                                            <span className="fw-bold fs-5" style={{color: "#B85C6E"}}>
                                                ${order.totalAmount.toFixed(2)}
                                            </span>
                                        </div>

                                        {/* Actions */}
                                        {order.orderStatus === "PENDING" && (
                                            <div className="d-flex gap-2 pt-1">
                                                <button type="button" className="btn flex-grow-1 rounded-pill text-white py-2" style={{backgroundColor: "#198754", border: "none"}} onClick={() => updateOrderStatus(order.id, "CONFIRMED")}>
                                                    <FiCheckCircle className="me-2"/>Confirm
                                                </button>
                                                <button type="button" className="btn flex-grow-1 rounded-pill py-2" style={{color: "#B02A37", border: "1px solid #B02A37", backgroundColor: "white"}} onClick={() => updateOrderStatus(order.id, "CANCELLED")}>
                                                    <FiXCircle className="me-2"/>Cancel
                                                </button>
                                            </div>
                                        )}

                                        {order.orderStatus === "CONFIRMED" && (
                                            <div className="d-flex gap-2 pt-1">
                                                <button type="button" className="btn flex-grow-1 rounded-pill text-white py-2" style={{backgroundColor: "#B85C6E", border: "none"}} onClick={() => updateOrderStatus(order.id, "PROCESSING")}>
                                                    <FiPackage className="me-2"/>Start Processing
                                                </button>
                                                <button type="button" className="btn rounded-pill py-2 px-3" style={{color: "#B02A37", border: "1px solid #B02A37", backgroundColor: "white"}} onClick={() => updateOrderStatus(order.id, "CANCELLED")}>
                                                    <FiXCircle className="me-2"/>Cancel
                                                </button>
                                            </div>
                                        )}

                                        {order.orderStatus === "PROCESSING" && (
                                            <div className="d-flex gap-2 pt-1">
                                                <button type="button" className="btn flex-grow-1 rounded-pill text-white py-2" style={{backgroundColor: "#198754", border: "none"}} onClick={() => updateOrderStatus(order.id, "DELIVERED")}>
                                                    <FiCheckCircle className="me-2"/>Mark as Delivered
                                                </button>
                                                <button type="button" className="btn rounded-pill py-2 px-3" style={{color: "#B02A37", border: "1px solid #B02A37", backgroundColor: "white"}} onClick={() => updateOrderStatus(order.id, "CANCELLED")}>
                                                    <FiXCircle className="me-2"/>Cancel
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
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

                                {Array.from({length: Math.min(5, totalPages)}, (_, index) => {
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