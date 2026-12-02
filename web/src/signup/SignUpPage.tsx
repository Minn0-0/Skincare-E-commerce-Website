import { useState } from "react";
import type {CreateUserDto} from "./dto/CreateUserDto.ts";
import {createUser} from "./api/SignUpApi.ts";
import { Link } from "react-router-dom";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";

const emptyForm: CreateUserDto = {
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: ""
};

export default function SignUpPage() {
    const [formData, setFormData] = useState<CreateUserDto>(emptyForm);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        if (name === "phoneNumber" && !/^\d*$/.test(value)) {
            return;
        }
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setMessage("");
        setLoading(true);

        try {
            await createUser(formData);
            setFormData({ ...emptyForm });
            setMessage("Customer account created successfully, Please log in back.");
        } catch {
            setError("Failed to create customer account.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Header />

            <main className="py-5" style={{ backgroundColor: "#FDF6F5", minHeight: "80vh" }}>
                <div className="container py-5">
                    <div className="row justify-content-center">
                        <div className="col-md-8 col-lg-7">
                            <div className="bg-white rounded-4 shadow-sm p-4 p-md-5">
                                <div className="text-center mb-4">
                                    <p
                                        className="text-uppercase fw-semibold mb-2"
                                        style={{
                                            color: "#D4838F",
                                            letterSpacing: "2px",
                                            fontSize: "0.8rem"
                                        }}
                                    >
                                        ✨ Join GlowSkin
                                    </p>

                                    <h2 className="fw-light" style={{ fontFamily: "serif" }}>
                                        Create <span style={{ color: "#B85C6E" }}>Account</span>
                                    </h2>

                                    <p className="text-muted small mb-0">
                                        Join us and make self-care part of your everyday ritual.
                                    </p>
                                </div>

                                {message && (
                                    <div
                                        className="alert border-0 rounded-3 py-2 mb-3 text-center small"
                                        style={{
                                            backgroundColor: "#EDF5EC",
                                            color: "#456846"
                                        }}
                                    >
                                        {message}
                                    </div>
                                )}

                                {error && (
                                    <div className="alert alert-danger py-2 small rounded-3">
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit}>
                                    <div className="row g-3">
                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold small text-muted">
                                                Username
                                            </label>
                                            <input
                                                type="text"
                                                name="username"
                                                className="form-control rounded-3 shadow-none bg-light border-0 py-2"
                                                placeholder="Choose a username"
                                                value={formData.username}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold small text-muted">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                className="form-control rounded-3 shadow-none bg-light border-0 py-2"
                                                placeholder="you@example.com"
                                                value={formData.email}
                                                onChange={handleChange}
                                                required
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold small text-muted">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                name="password"
                                                className="form-control rounded-3 shadow-none bg-light border-0 py-2"
                                                placeholder="Minimum 8 characters"
                                                value={formData.password}
                                                onChange={handleChange}
                                                required
                                                minLength={8}
                                            />
                                        </div>

                                        <div className="col-md-6">
                                            <label className="form-label fw-semibold small text-muted">
                                                Phone Number
                                            </label>
                                            <input
                                                type="tel"
                                                name="phoneNumber"
                                                className="form-control rounded-3 shadow-none bg-light border-0 py-2"
                                                placeholder="Your phone number"
                                                value={formData.phoneNumber}
                                                onChange={handleChange}
                                                required
                                                maxLength={11}
                                                minLength={9}
                                                pattern="[0-9]{9,11}"
                                                title="Phone number must contain 9 to 11 digits"
                                            />
                                        </div>

                                        <div className="col-12">
                                            <label className="form-label fw-semibold small text-muted">
                                                Delivery Address
                                            </label>
                                            <textarea
                                                name="address"
                                                className="form-control rounded-3 shadow-none bg-light border-0 p-3"
                                                placeholder="Enter your full address"
                                                rows={2}
                                                value={formData.address}
                                                onChange={handleChange}
                                                required
                                                style={{ resize: "vertical" }}
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn w-100 rounded-pill text-white py-2 mt-4 fw-semibold"
                                        style={{
                                            backgroundColor: "#B85C6E",
                                            border: "none",
                                            transition: "all 0.3s ease"
                                        }}
                                        disabled={loading}
                                        onMouseEnter={e => e.currentTarget.style.backgroundColor = "#9E495B"}
                                        onMouseLeave={e => e.currentTarget.style.backgroundColor = "#B85C6E"}
                                    >
                                        {loading ? "Creating Account..." : "Create Account"}
                                    </button>

                                    <div className="text-center mt-4">
                                        <span className="text-muted small">
                                            Already have an account?{" "}
                                        </span>
                                        <Link
                                            to="/login"
                                            className="small text-decoration-none fw-semibold"
                                            style={{ color: "#B85C6E" }}
                                        >
                                            Sign in
                                        </Link>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}