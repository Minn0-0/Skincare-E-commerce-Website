import { useState } from "react";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";
import { FiMail, FiPhone, FiMapPin, FiClock, FiSend } from "react-icons/fi";
import {UserHelpApi} from "./api/UserHelpApi.ts";

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            await UserHelpApi.saveUserHelp(formData);

            setSubmitted(true);
            setFormData({
                name: "",
                email: "",
                subject: "",
                message: ""
            });

            setTimeout(() => setSubmitted(false), 5000);
        } catch (error) {
            console.error("Failed to send message:", error);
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

                    .contact-card {
                        transition: transform 0.3s ease, box-shadow 0.3s ease;
                    }
                    .contact-card:hover {
                        transform: translateY(-5px);
                        box-shadow: 0 10px 25px rgba(184, 92, 110, 0.08) !important;
                    }
                `}
            </style>

            <Header />

            <main>
                {/* Hero Section */}
                <section className="py-2 text-center" style={{ backgroundColor: "#FDF6F5" }}>
                    <div className="container py-4 animate-slide-up">
                        <p className="text-uppercase fw-semibold tracking-wide" style={{ color: "#D4838F", letterSpacing: "2px", fontSize: "0.85rem" }}>
                            ✨ We'd love to hear from you
                        </p>
                        <h1 className="display-4 fw-light text-dark mb-3" style={{ fontFamily: "serif" }}>
                            Get in <span className="fw-bold" style={{ color: "#B85C6E" }}>Touch</span>
                        </h1>
                        <p className="lead text-muted mx-auto" style={{ maxWidth: "600px", fontSize: "1.05rem" }}>
                            Have questions about our skincare formulas, need a personalized routine recommendation, or need help with your order? Our team is here to help.
                        </p>
                    </div>
                </section>

                {/* Main Content Section */}
                <section className="py-5 bg-white">
                    <div className="container py-4">
                        <div className="row g-5">

                            {/* Contact Information Cards */}
                            <div className="col-lg-5 animate-slide-up">
                                <h3 className="fw-bold mb-4" style={{ fontFamily: "serif", color: "#2B2B2B" }}>
                                    Contact Information
                                </h3>
                                <p className="text-muted mb-4" style={{ fontSize: "0.95rem" }}>
                                    Reach out to us through any of the channels below, and we will get back to you within 24 hours.
                                </p>

                                <div className="d-flex flex-column gap-4">
                                    {/* Email */}
                                    <div className="d-flex align-items-start gap-3 p-4 rounded-4 border contact-card" style={{ borderColor: "rgba(184, 92, 110, 0.15) !important", backgroundColor: "#FAFAFA" }}>
                                        <div className="rounded-circle p-3 d-flex align-items-center justify-content-center text-white flex-shrink-0" style={{ backgroundColor: "#B85C6E", width: "48px", height: "48px" }}>
                                            <FiMail size={22} />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1" style={{ color: "#2B2B2B" }}>Email Us</h6>
                                            <p className="text-muted mb-0" style={{ fontSize: "0.95rem" }}>support@glowskin.com</p>
                                            <p className="text-muted mb-0" style={{ fontSize: "0.85rem" }}>help@glowskin.com</p>
                                        </div>
                                    </div>

                                    {/* Phone */}
                                    <div className="d-flex align-items-start gap-3 p-4 rounded-4 border contact-card" style={{ borderColor: "rgba(184, 92, 110, 0.15) !important", backgroundColor: "#FAFAFA" }}>
                                        <div className="rounded-circle p-3 d-flex align-items-center justify-content-center text-white flex-shrink-0" style={{ backgroundColor: "#B85C6E", width: "48px", height: "48px" }}>
                                            <FiPhone size={22} />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1" style={{ color: "#2B2B2B" }}>Call Us</h6>
                                            <p className="text-muted mb-0" style={{ fontSize: "0.95rem" }}>+1 (800) 555-GLOW</p>
                                            <p className="text-muted mb-0" style={{ fontSize: "0.85rem" }}>Mon - Fri: 9:00 AM - 6:00 PM EST</p>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="d-flex align-items-start gap-3 p-4 rounded-4 border contact-card" style={{ borderColor: "rgba(184, 92, 110, 0.15) !important", backgroundColor: "#FAFAFA" }}>
                                        <div className="rounded-circle p-3 d-flex align-items-center justify-content-center text-white flex-shrink-0" style={{ backgroundColor: "#B85C6E", width: "48px", height: "48px" }}>
                                            <FiMapPin size={22} />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1" style={{ color: "#2B2B2B" }}>Our Headquarters</h6>
                                            <p className="text-muted mb-0" style={{ fontSize: "0.95rem" }}>123 Radiance Avenue, Suite 400</p>
                                            <p className="text-muted mb-0" style={{ fontSize: "0.85rem" }}>New York, NY 10001</p>
                                        </div>
                                    </div>

                                    {/* Business Hours */}
                                    <div className="d-flex align-items-start gap-3 p-4 rounded-4 border contact-card" style={{ borderColor: "rgba(184, 92, 110, 0.15) !important", backgroundColor: "#FAFAFA" }}>
                                        <div className="rounded-circle p-3 d-flex align-items-center justify-content-center text-white flex-shrink-0" style={{ backgroundColor: "#B85C6E", width: "48px", height: "48px" }}>
                                            <FiClock size={22} />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1" style={{ color: "#2B2B2B" }}>Hours of Operation</h6>
                                            <p className="text-muted mb-0" style={{ fontSize: "0.95rem" }}>Monday – Friday: 9am – 6pm</p>
                                            <p className="text-muted mb-0" style={{ fontSize: "0.85rem" }}>Saturday – Sunday: Closed</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Form */}
                            <div className="col-lg-7 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                                <div className="p-4 p-md-5 rounded-5 shadow-sm" style={{ backgroundColor: "#FDF6F5", border: "1px solid rgba(184, 92, 110, 0.15)" }}>
                                    <h3 className="fw-bold mb-3" style={{ fontFamily: "serif", color: "#2B2B2B" }}>
                                        Tell us how we can help
                                    </h3>
                                    <p className="text-muted mb-4" style={{ fontSize: "0.95rem" }}>
                                        Fill out the form below and Our team will get back to you promptly
                                    </p>

                                    {submitted && (
                                        <div className="alert alert-success rounded-4 mb-4" role="alert" style={{ backgroundColor: "#E6F4EA", color: "#137333", border: "none" }}>
                                            ✨  Thank you! Your message has been sent successfully. We’ll reply to you by email soon.
                                        </div>
                                    )}

                                    <form onSubmit={handleSubmit}>
                                        <div className="row g-3">
                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold text-dark" style={{ fontSize: "0.9rem" }}>Your Name</label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    className="form-control rounded-pill px-4 py-3 shadow-none border-0"
                                                    placeholder="e.g. Jane Doe"
                                                    style={{ backgroundColor: "#fff" }}
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label fw-semibold text-dark" style={{ fontSize: "0.9rem" }}>Email Address</label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    className="form-control rounded-pill px-4 py-3 shadow-none border-0"
                                                    placeholder="e.g. jane@example.com"
                                                    style={{ backgroundColor: "#fff" }}
                                                />
                                            </div>

                                            <div className="col-12">
                                                <label className="form-label fw-semibold text-dark" style={{ fontSize: "0.9rem" }}>Subject</label>
                                                <input
                                                    type="text"
                                                    name="subject"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    required
                                                    className="form-control rounded-pill px-4 py-3 shadow-none border-0"
                                                    placeholder="What is this regarding?"
                                                    style={{ backgroundColor: "#fff" }}
                                                />
                                            </div>

                                            <div className="col-12">
                                                <label className="form-label fw-semibold text-dark" style={{ fontSize: "0.9rem" }}>Message</label>
                                                <textarea
                                                    name="message"
                                                    rows={5}
                                                    value={formData.message}
                                                    onChange={handleChange}
                                                    required
                                                    className="form-control rounded-4 px-4 py-3 shadow-none border-0"
                                                    placeholder="Write your message here..."
                                                    style={{ backgroundColor: "#fff" }}
                                                />
                                            </div>

                                            <div className="col-12 mt-4">
                                                <button
                                                    type="submit"
                                                    className="btn btn-lg w-100 py-3 rounded-pill text-white shadow-sm d-flex align-items-center justify-content-center gap-2"
                                                    style={{ backgroundColor: "#B85C6E", border: "none", transition: "all 0.3s ease" }}
                                                >
                                                    <FiSend size={18} /> Send Message
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>
            </main>

            <Footer />
        </>
    );
}