import {useState} from "react";
import {FiMapPin, FiCreditCard, FiCheckCircle, FiPhone, FiHash, FiImage} from "react-icons/fi";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";
import {useCreateOrder} from "./hook/useOrder.ts";
import type {PaymentMethod} from "./dto/OrderDto.ts";
import {useCartItems, useUpdateCartItem,useClearCart} from "./hook/useCart.ts";
import axios from "axios";

export default function OrderPage()
{
    const createOrder = useCreateOrder();

    const [phoneNumber, setPhoneNumber] = useState("");
    const [address, setAddress] = useState("");
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("CASH_ON_DELIVERY");
    const [transactionId, setTransactionId] = useState("");
    const [image, setImage] = useState("");
    const [success, setSuccess] = useState(false);
    const {data: cartItems = [], isLoading} = useCartItems();
    const updateCartItem = useUpdateCartItem();
    const clearCart = useClearCart();

    const totalAmount = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const [errorMessage, setErrorMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) =>
    {
        e.preventDefault();
        setErrorMessage("");
        setSuccess(false);

        try
        {
            await createOrder.mutateAsync({
                address,
                phoneNumber,
                paymentMethod,
                transactionId: paymentMethod === "CASH_ON_DELIVERY"
                    ? undefined
                    : transactionId,
                image: paymentMethod === "CASH_ON_DELIVERY"
                    ? undefined
                    : image
            });

            setSuccess(true);
            setPhoneNumber("");
            setAddress("");
            setPaymentMethod("CASH_ON_DELIVERY");
            setTransactionId("");
            setImage("");
        }
        catch (error)
        {
            if (axios.isAxiosError(error))
            {
                setErrorMessage(
                    error.response?.data ||
                    "Unable to place your order. Please try again."
                );
            }
            else
            {
                setErrorMessage(
                    "Unable to place your order. Please try again."
                );
            }
        }
    };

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
                <div className="container">

                    {/* Page Heading */}
                    <div className="text-center mb-5 animate-slide-up">
                        <p
                            className="text-uppercase fw-semibold"
                            style={{
                                color: "#D4838F",
                                letterSpacing: "2px",
                                fontSize: "0.85rem"
                            }}
                        >
                            ✨ Checkout
                        </p>

                        <h1
                            className="fw-light text-dark"
                            style={{fontFamily: "serif"}}
                        >
                            Complete Your <span style={{color: "#B85C6E"}}>Order</span>
                        </h1>
                    </div>

                    {errorMessage && (
                        <div className="alert alert-danger rounded-4 mb-4 animate-slide-up">
                            <div className="fw-bold mb-2">
                                Unable to place your order
                            </div>

                            <div style={{whiteSpace: "pre-line"}}>
                                {errorMessage}
                            </div>
                        </div>
                    )}

                    {success && (
                        <div className="alert alert-success d-flex align-items-center gap-2 rounded-4 mb-4 animate-slide-up">
                            <FiCheckCircle />
                            Your order has been placed successfully!
                        </div>
                    )}

                    <div className="row g-4">

                        {/* Delivery Information */}
                        <div
                            className="col-lg-7 animate-slide-up"
                            style={{animationDelay: "0.15s"}}
                        >
                            <div className="bg-white rounded-4 shadow-sm p-4">
                                <h4
                                    className="fw-bold mb-4"
                                    style={{fontFamily: "serif"}}
                                >
                                    Delivery Information
                                </h4>

                                <form onSubmit={handleSubmit}>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">
                                            <FiPhone className="me-2" />
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            className="form-control shadow-none"
                                            placeholder="Enter your phone number"
                                            value={phoneNumber}
                                            onChange={(e) => setPhoneNumber(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">
                                            <FiMapPin className="me-2" />
                                            Delivery Address
                                        </label>

                                        <textarea
                                            className="form-control shadow-none"
                                            rows={4}
                                            placeholder="Enter your delivery address..."
                                            value={address}
                                            onChange={(e) => setAddress(e.target.value)}
                                            required
                                        />
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold">
                                            <FiCreditCard className="me-2" />
                                            Payment Method
                                        </label>

                                        <select
                                            className="form-select shadow-none"
                                            value={paymentMethod}
                                            onChange={(e) =>
                                                setPaymentMethod(e.target.value as PaymentMethod)
                                            }
                                        >
                                            <option value="CASH_ON_DELIVERY">
                                                Cash on Delivery
                                            </option>
                                            <option value="KPAY">KPay</option>
                                            <option value="WAVEPAY">WavePay</option>
                                            <option value="AYAPAY">AYA Pay</option>
                                        </select>
                                    </div>

                                    {paymentMethod !== "CASH_ON_DELIVERY" && (
                                        <>
                                            <div className="mb-4">
                                                <div className="mb-3 p-3 bg-light rounded">
                                                    <div className="text-muted">
                                                        KPay / Wave / AYA Pay - 09442747702 (Minn Thiha Kyaw)
                                                    </div>

                                                </div>
                                                <label className="form-label fw-semibold">
                                                    <FiHash className="me-2" />
                                                    Transaction ID
                                                </label>

                                                <input
                                                    type="text"
                                                    className="form-control shadow-none"
                                                    placeholder="Enter your transaction ID"
                                                    value={transactionId}
                                                    onChange={(e) => setTransactionId(e.target.value)}
                                                    required
                                                />
                                            </div>

                                            <div className="mb-4">
                                                <label className="form-label fw-semibold">
                                                    <FiImage className="me-2" />
                                                    Payment Screenshot
                                                </label>

                                                <input
                                                    type="file"
                                                    className="form-control shadow-none"
                                                    accept="image/*"
                                                    onChange={(e) =>
                                                    {
                                                        const file = e.target.files?.[0];

                                                        if (file)
                                                        {
                                                            const reader = new FileReader();

                                                            reader.onloadend = () =>
                                                            {
                                                                setImage(reader.result as string);
                                                            };

                                                            reader.readAsDataURL(file);
                                                        }
                                                    }}
                                                    required
                                                />
                                            </div>
                                        </>
                                    )}

                                    <button
                                        type="submit"
                                        className="btn w-100 rounded-pill py-3 text-white"
                                        style={{
                                            backgroundColor: "#B85C6E",
                                            border: "none"
                                        }}
                                        disabled={createOrder.isPending}
                                    >
                                        {createOrder.isPending
                                            ? "Placing Order..."
                                            : "Place Order"}
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Order Summary */}
                        <div
                            className="col-lg-5 animate-slide-up"
                            style={{animationDelay: "0.3s"}}
                        >
                            <div className="bg-white rounded-4 shadow-sm p-4">

                                <div className="d-flex justify-content-between align-items-center mb-4">
                                    <h4
                                        className="fw-bold mb-0"
                                        style={{fontFamily: "serif"}}
                                    >
                                        Order Summary
                                    </h4>

                                    {cartItems.length > 0 && (
                                        <button
                                            type="button"
                                            className="btn btn-sm btn-outline-danger rounded-pill px-3"
                                            onClick={() => clearCart.mutate()}
                                            disabled={clearCart.isPending}
                                        >
                                            {clearCart.isPending ? "Clearing..." : "Clear Cart"}
                                        </button>
                                    )}
                                </div>

                                {isLoading ? (
                                    <p className="text-muted">Loading cart...</p>
                                ) : cartItems.length === 0 ? (
                                    <p className="text-muted">
                                        Your cart is empty.
                                    </p>
                                ) : (
                                    cartItems.map((item) => (
                                        <div
                                            key={item.id}
                                            className="d-flex gap-3 mb-4"
                                        >
                                            <img
                                                src={item.productImage}
                                                alt={item.productName}
                                                className="rounded-3"
                                                style={{
                                                    width: "75px",
                                                    height: "75px",
                                                    objectFit: "cover"
                                                }}
                                            />

                                            <div className="flex-grow-1">
                                                <div className="fw-semibold">
                                                    {item.productName}
                                                </div>

                                                <div
                                                    className="small"
                                                    style={{color: "#B85C6E"}}
                                                >
                                                    ${item.price.toFixed(2)}
                                                </div>

                                                <div className="d-flex align-items-center mt-2">
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() =>
                                                            updateCartItem.mutate({
                                                                cartItemId: item.id,
                                                                quantity: item.quantity - 1
                                                            })
                                                        }
                                                        disabled={updateCartItem.isPending}
                                                    >
                                                        −
                                                    </button>

                                                    <span
                                                        className="mx-3 fw-semibold"
                                                        style={{
                                                            minWidth: "20px",
                                                            textAlign: "center"
                                                        }}
                                                    >
                                                        {item.quantity}
                                                    </span>

                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-secondary"
                                                        onClick={() =>
                                                            updateCartItem.mutate({
                                                                cartItemId: item.id,
                                                                quantity: item.quantity + 1
                                                            })
                                                        }
                                                        disabled={updateCartItem.isPending}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="fw-semibold">
                                                ${(item.price * item.quantity).toFixed(2)}
                                            </div>
                                        </div>
                                    ))
                                )}
                                <hr />
                                <div className="d-flex justify-content-between mb-3">
                                    <span className="text-muted">Shipping</span>
                                    <span>Free</span>
                                </div>

                                <div className="d-flex justify-content-between">
                                    <span className="fw-bold">Total</span>

                                    <span
                                        className="fw-bold fs-4"
                                        style={{color: "#B85C6E"}}
                                    >
                                        ${totalAmount.toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}