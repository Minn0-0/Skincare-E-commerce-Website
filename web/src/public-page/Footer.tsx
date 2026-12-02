import { Link } from "react-router-dom";
import {
    FiFacebook,
    FiInstagram,
    FiTwitter
} from "react-icons/fi";

export default function Footer() {
    return (
        <footer className="text-white mt-5" style={{ background: "linear-gradient(135deg, #7A3F4B 0%, #A65365 50%, #C97887 100%)" }}>
            <div className="container py-5">
                <div className="row g-5">
                    {/* Brand */}
                    <div className="col-lg-4">
                        <h3 className="fw-bold mb-3" style={{ fontFamily: "serif" }}>
                            Glow<span style={{ color: "#D4838F" }}>Skin</span>
                        </h3>
                        <p className="text-white-55 mb-4" style={{ fontSize: "0.95rem" }}>
                            Simple, clean luxury skincare formulated to bring out your skin's
                            healthiest, most luminous glow.
                        </p>

                        <div className="d-flex gap-3">
                            <a href="#" className="text-white p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: "rgba(255,255,255,0.08)", width: "38px", height: "38px" }}>
                                <FiFacebook size={18} />
                            </a>

                            <a href="#" className="text-white p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: "rgba(255,255,255,0.08)", width: "38px", height: "38px" }}>
                                <FiInstagram size={18} />
                            </a>

                            <a href="#" className="text-white p-2 rounded-circle d-flex align-items-center justify-content-center" style={{ backgroundColor: "rgba(255,255,255,0.08)", width: "38px", height: "38px" }}>
                                <FiTwitter size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Shop */}
                    <div className="col-6 col-lg-2">
                        <h6 className="fw-bold mb-3 text-uppercase tracking-wider" style={{ fontSize: "0.85rem", letterSpacing: "1px", color: "#D4838F" }}>
                            Shop
                        </h6>

                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link
                                    to="/products"
                                    className="text-white-50 text-decoration-none"
                                >
                                    All Products
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link
                                    to="/categories"
                                    className="text-white-50 text-decoration-none"
                                >
                                    Categories
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/cart"
                                    className="text-white-50 text-decoration-none"
                                >
                                    Cart
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Help */}
                    <div className="col-6 col-lg-2">
                        <h6 className="fw-bold mb-3 text-uppercase tracking-wider" style={{ fontSize: "0.85rem", letterSpacing: "1px", color: "#D4838F" }}>
                            Help
                        </h6>

                        <ul className="list-unstyled">
                            <li className="mb-2">
                                <Link
                                    to="/about"
                                    className="text-white-50 text-decoration-none"
                                >
                                    About Us
                                </Link>
                            </li>

                            <li className="mb-2">
                                <Link
                                    to="/contact"
                                    className="text-white-50 text-decoration-none"
                                >
                                    Contact
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/faq"
                                    className="text-white-50 text-decoration-none"
                                >
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div className="col-lg-4">
                        <h6 className="fw-bold mb-3 text-uppercase tracking-wider" style={{ fontSize: "0.85rem", letterSpacing: "1px", color: "#D4838F" }}>
                            Stay Connected
                        </h6>

                        <p className="text-white-50 mb-3" style={{ fontSize: "0.95rem" }}>
                            Subscribe to receive exclusive skincare tips,
                            early access to new launches, and special offers.
                        </p>

                        <div className="input-group">
                            <input
                                type="email"
                                className="form-control bg-transparent text-white border-secondary shadow-none"
                                placeholder="Enter your email"
                                style={{ borderColor: "rgba(255,255,255,0.2)" }}
                            />

                            <button className="btn text-white px-4" style={{ backgroundColor: "#B85C6E" }}>
                                Join
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div style={{ borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
                <div className="container py-3">
                    <p className="text-white-50 text-center mb-0" style={{ fontSize: "0.85rem" }}>
                        © 2026 GlowSkin. Crafted for graceful living. All rights reserved.
                    </p>
                </div>
            </div>

        </footer>
    );
}