import { Link } from "react-router-dom";
import { FiShoppingBag, FiUser, FiSearch } from "react-icons/fi";
import { useAuthStore } from "../login/hook/useAuthStore";
import { useEffect, useState } from "react";
import { getCartCount } from "../cart/api/CartApi";

export default function Header()
{
    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
    const username = useAuthStore((state) => state.username);
    const [cartCount, setCartCount] = useState(0);
    const role = useAuthStore((state) => state.role);
    const profilePath =
        role === "ROLE_ADMIN"
            ? "/admin-profile"
            : role === "ROLE_STAFF"
                ? "/staff-profile"
                : "/profile";

    console.log("isAuthenticated:", isAuthenticated);
    console.log("username:", username);
    console.log("role:", role);

    useEffect(() =>
    {
        if (!isAuthenticated)
        {
            setCartCount(0);
            return;
        }
        const loadCartCount = async () =>
        {
            try
            {
                const count = await getCartCount();
                setCartCount(count);
            }
            catch (error)
            {
                console.error("Failed to load cart count:", error);
            }
        };
        loadCartCount();
        const handleCartUpdated = () =>
        {
            loadCartCount();
        };
        window.addEventListener("cartUpdated", handleCartUpdated);
        return () =>
        {
            window.removeEventListener("cartUpdated", handleCartUpdated);
        };
    }, [isAuthenticated]);

    return (
        <header className="sticky-top bg-white">
            <div className="text-center py-1 text-white text-uppercase" style={{ backgroundColor: "#B85C6E", fontSize: "0.75rem", letterSpacing: "1.5px" }}>
                Complimentary shipping on orders over $50 🤍 Use code GLOW
            </div>

            <nav className="navbar navbar-expand-lg bg-white border-bottom py-3">
                <div className="container">

                    <Link
                        to="/"
                        className="navbar-brand fw-bold fs-3 text-dark"
                        style={{ fontFamily: "serif", letterSpacing: "-0.5px" }}
                    >
                        Glow<span style={{ color: "#B85C6E" }}>Skin</span>
                    </Link>

                    <button
                        className="navbar-toggler border-0 shadow-none"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#mainNavbar"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="mainNavbar">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">

                            <li className="nav-item">
                                <Link to="/" className="nav-link text-dark" style={{ fontFamily: "Georgia, serif", letterSpacing: "0.5px" }}>
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/products" className="nav-link text-dark" style={{ fontFamily: "Georgia, serif", letterSpacing: "0.5px" }}>
                                    Shop
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/reviews" className="nav-link text-dark" style={{ fontFamily: "Georgia, serif", letterSpacing: "0.5px" }}>
                                    Review
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/order" className="nav-link text-dark" style={{ fontFamily: "Georgia, serif", letterSpacing: "0.5px" }}>
                                    Order
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link to="/contact" className="nav-link text-dark" style={{ fontFamily: "Georgia, serif", letterSpacing: "0.5px" }}>
                                    Contact
                                </Link>
                            </li>

                        </ul>

                        <div className="d-flex align-items-center gap-4">

                            <button className="btn btn-link text-dark p-0 text-decoration-none">
                                <FiSearch size={20} />
                            </button>

                            {isAuthenticated ? (
                                <Link
                                    to={profilePath}
                                    className="text-decoration-none"
                                    style={{ color: "#B85C6E" }}
                                >
                                    <span
                                        className="d-flex align-items-center justify-content-center rounded-circle fw-semibold"
                                        style={{
                                            width: "32px",
                                            height: "32px",
                                            backgroundColor: "#FDF6F5",
                                            border: "1px solid #B85C6E"
                                        }}
                                    >
                                        {username?.charAt(0).toUpperCase()}
                                    </span>
                                </Link>
                            ) : (
                                <Link to="/login" className="text-dark">
                                    <FiUser size={20} />
                                </Link>
                            )}

                            <Link to="/order" className="text-dark position-relative">
                                <FiShoppingBag size={20}/>

                                {cartCount > 0 && (
                                    <span
                                        className="position-absolute top-0 start-100 translate-middle badge rounded-pill text-white"
                                        style={{backgroundColor: "#B85C6E", fontSize: "0.6rem"}}
                                    >
                                        {cartCount}
                                    </span>
                                )}
                            </Link>

                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}