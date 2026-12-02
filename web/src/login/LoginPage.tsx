import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {FiLock, FiMail} from "react-icons/fi";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";
import {loginApiCall} from "../auth/api/AuthApi.ts";
import {useAuthStore} from "../login/hook/useAuthStore.ts";
import { jwtDecode } from "jwt-decode";

interface JwtPayload
{
    sub: string;
    roles: string[];
}

export default function LoginPage() {
    const navigate = useNavigate();
    const setAuth = useAuthStore((state) => state.setAuth);

    const [usernameEmail, setUsernameEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await loginApiCall({
                usernameEmail,
                password
            });
            const decoded = jwtDecode<JwtPayload>(response.accessToken);
            const role = decoded.roles?.[0];
            setAuth(
                response.accessToken,
                response.refreshToken,
                decoded.sub,
                role
            );
            navigate("/");
        } catch (error) {
            setError("Invalid username/email or password.");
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
                        <div className="col-md-6 col-lg-5">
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
                                        ✨ Welcome Back
                                    </p>

                                    <h2 className="fw-light" style={{ fontFamily: "serif" }}>
                                        Sign <span style={{ color: "#B85C6E" }}>In</span>
                                    </h2>

                                    <p className="text-muted small mb-0">
                                        Sign in to your GlowSkin account.
                                    </p>
                                </div>

                                {error && (
                                    <div className="alert alert-danger py-2 small">
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleLogin}>
                                    <div className="mb-3">
                                        <label className="form-label fw-semibold small">
                                            Username or Email
                                        </label>

                                        <div className="input-group">
                                            <span className="input-group-text bg-white">
                                                <FiMail color="#B85C6E" />
                                            </span>

                                            <input
                                                type="text"
                                                className="form-control shadow-none"
                                                value={usernameEmail}
                                                onChange={(e) => setUsernameEmail(e.target.value)}
                                                placeholder="Enter username or email"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="mb-4">
                                        <label className="form-label fw-semibold small">
                                            Password
                                        </label>

                                        <div className="input-group">
                                            <span className="input-group-text bg-white">
                                                <FiLock color="#B85C6E" />
                                            </span>

                                            <input
                                                type="password"
                                                className="form-control shadow-none"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                placeholder="Enter your password"
                                                required
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn w-100 rounded-pill text-white py-2"
                                        style={{
                                            backgroundColor: "#B85C6E",
                                            border: "none"
                                        }}
                                        disabled={loading}
                                    >
                                        {loading ? "Signing In..." : "Sign In"}
                                    </button>
                                </form>

                                <div className="text-center mt-4">
                                    <span className="text-muted small">
                                        Don't have an account?{" "}
                                    </span>

                                    <Link
                                        to="/sign-up"
                                        className="small text-decoration-none fw-semibold"
                                        style={{
                                            color: "#B85C6E"
                                        }}
                                    >
                                        Create Account
                                    </Link>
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