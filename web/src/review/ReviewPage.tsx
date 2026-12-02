import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiStar, FiEdit3, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import Header from "../public-page/Header.tsx";
import Footer from "../public-page/Footer.tsx";
import { useReviews, useCreateReview } from "./hook/useReviews.ts";
import {useAuthStore} from "../login/hook/useAuthStore.ts";
import { motion } from "framer-motion";

function Stars({ rating }: { rating: number }) {
    return (
        <div className="d-flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <FiStar
                    key={star}
                    size={17}
                    fill={star <= rating ? "#B85C6E" : "none"}
                    color="#B85C6E"
                />
            ))}
        </div>
    );
}

export default function ReviewPage() {
    const navigate = useNavigate();
    const [showForm, setShowForm] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedRatingFilter, setSelectedRatingFilter] = useState<number | "ALL">("ALL");
    const reviewsPerPage = 4;

    const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

    const handleWriteReviewClick = () => {
        if (!isAuthenticated) {
            navigate("/login");
            return;
        }
        setShowForm(true);
    };

    // Form state
    const [rating, setRating] = useState<number>(5);
    const [comment, setComment] = useState<string>("");

    // React Query hooks
    const { data: reviews = [], isLoading: loading } = useReviews();
    const createReviewMutation = useCreateReview();

    const handleCreateReview = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!comment.trim()) return;

        createReviewMutation.mutate(
            { rating, comment },
            {
                onSuccess: () => {
                    setComment("");
                    setRating(5);
                    setShowForm(false);
                },
            }
        );
    };

    const averageRating =
        reviews.length > 0
            ? reviews.reduce((total, review) => total + review.rating, 0) / reviews.length
            : 0;

    // Filter reviews based on selected rating
    const filteredReviews = selectedRatingFilter === "ALL"
        ? reviews
        : reviews.filter((review) => review.rating === selectedRatingFilter);

    // Pagination logic based on filtered results
    const totalPages = Math.ceil(filteredReviews.length / reviewsPerPage);
    const indexOfLastReview = currentPage * reviewsPerPage;
    const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
    const currentReviews = filteredReviews.slice(indexOfFirstReview, indexOfLastReview);

    // Handle filter change and reset to page 1
    const handleFilterChange = (filter: number | "ALL") => {
        setSelectedRatingFilter(filter);
        setCurrentPage(1);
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

                    /* Staggered delay for review cards grid to animate them one by one */
                    .review-card-stagger {
                        opacity: 0;
                        animation: slideUpFade 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }

                    .review-card-stagger:nth-child(1) { animation-delay: 0.05s; }
                    .review-card-stagger:nth-child(2) { animation-delay: 0.1s; }
                    .review-card-stagger:nth-child(3) { animation-delay: 0.15s; }
                    .review-card-stagger:nth-child(4) { animation-delay: 0.2s; }
                `}
            </style>

            <Header />

            <main className="py-5" style={{ backgroundColor: "#FDF6F5", minHeight: "80vh" }}>
                <div className="container">
                    {/* Page Title */}
                    <motion.div
                        className="text-center mb-5"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0 }}
                    >
                        <p className="text-uppercase fw-semibold" style={{ color: "#D4838F", letterSpacing: "2px", fontSize: "0.85rem" }}>
                            ✨ Customer Reviews
                        </p>
                        <h1 className="fw-light text-dark" style={{ fontFamily: "serif" }}>
                            What our customers are <span className="fw-bold" style={{ color: "#B85C6E" }}>saying</span>
                        </h1>
                        <p className="mx-auto mb-0 text-muted small mt-2" style={{ maxWidth: "620px" }}>
                            Your experience matters to us. Read what our customers have shared about their GlowSkin experience.
                        </p>
                    </motion.div>

                    {/* Rating Summary & Write Review Section (Side by Side) */}
                    <motion.div
                        className="row g-4 align-items-stretch mb-5"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.1 }}
                    >
                        {/* Rating Summary Box */}
                        <div className="col-lg-6">
                            <div
                                className="bg-white rounded-4 shadow-sm p-4 text-center h-100 d-flex flex-column justify-content-center border border-light"
                            >
                                <div
                                    className="display-5 fw-semibold"
                                    style={{ color: "#B85C6E" }}
                                >
                                    {averageRating.toFixed(1)}
                                </div>

                                <div className="d-flex justify-content-center gap-1 my-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <FiStar
                                            key={star}
                                            size={18}
                                            fill={star <= Math.round(averageRating) ? "#B85C6E" : "none"}
                                            color="#B85C6E"
                                        />
                                    ))}
                                </div>

                                <p className="text-muted mb-0 small">
                                    Based on {reviews.length} customer reviews
                                </p>
                            </div>
                        </div>

                        {/* Write Review Box / Form */}
                        <div className="col-lg-6">
                            <div
                                className="rounded-4 p-4 text-center h-100 d-flex flex-column justify-content-center border border-light"
                                style={{
                                    backgroundColor: "#F7EBEB"
                                }}
                            >
                                {!showForm ? (
                                    <>
                                        <FiEdit3
                                            size={24}
                                            color="#B85C6E"
                                            className="mb-2"
                                        />
                                        <h5
                                            className="fw-normal mb-1"
                                            style={{ fontFamily: "serif" }}
                                        >
                                            Share your thoughts
                                        </h5>
                                        <p className="text-muted mb-3 small">
                                            {isAuthenticated
                                                ? "We'd love to hear about your experience with GlowSkin."
                                                : "Please sign in to share your experience with GlowSkin."}
                                        </p>
                                        <button
                                            type="button"
                                            className="btn px-4 py-2 rounded-pill text-white btn-sm align-self-center shadow-sm"
                                            style={{
                                                backgroundColor: "#B85C6E",
                                                border: "none"
                                            }}
                                            onClick={handleWriteReviewClick}
                                        >
                                            {isAuthenticated ? "Write a Review" : "Login to Write a Review"}
                                        </button>
                                    </>
                                ) : (
                                    <form
                                        onSubmit={handleCreateReview}
                                        className="bg-white rounded-4 p-3 text-start w-100 shadow-sm"
                                    >
                                        <h6 className="mb-2">Write your review</h6>
                                        <label className="form-label fw-semibold small mb-1">
                                            Rating
                                        </label>
                                        <div className="d-flex gap-2 mb-2">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    className="btn p-0 shadow-none"
                                                    onClick={() => setRating(star)}
                                                >
                                                    <FiStar
                                                        size={20}
                                                        fill={star <= rating ? "#B85C6E" : "none"}
                                                        color="#B85C6E"
                                                    />
                                                </button>
                                            ))}
                                        </div>

                                        <label className="form-label fw-semibold small mb-1">
                                            Your comment
                                        </label>
                                        <textarea
                                            className="form-control form-control-sm mb-2 shadow-none"
                                            rows={3}
                                            value={comment}
                                            onChange={(e) => setComment(e.target.value)}
                                            placeholder="Tell us about your experience..."
                                            required
                                        />

                                        <div className="d-flex gap-2">
                                            <button
                                                type="submit"
                                                className="btn text-white rounded-pill px-3 btn-sm shadow-none"
                                                style={{
                                                    backgroundColor: "#B85C6E",
                                                    border: "none"
                                                }}
                                                disabled={createReviewMutation.isPending}
                                            >
                                                {createReviewMutation.isPending ? "Submitting..." : "Submit"}
                                            </button>
                                            <button
                                                type="button"
                                                className="btn btn-light rounded-pill px-3 btn-sm shadow-none"
                                                onClick={() => setShowForm(false)}
                                            >
                                                Cancel
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    </motion.div>

                    {/* Reviews List Header & Filter Controls Bar */}
                    <motion.div
                        className="row g-3 align-items-center mb-4 bg-white p-4 rounded-4 shadow-sm border border-light"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: 0.2 }}
                    >
                        <div className="col-lg-5">
                            <h2 className="fw-bold text-dark mb-1 h5" style={{ fontFamily: "serif" }}>
                                Customer Reviews
                            </h2>
                            <span className="text-muted small">
                                Showing {filteredReviews.length > 0 ? indexOfFirstReview + 1 : 0}-{Math.min(indexOfLastReview, filteredReviews.length)} of {filteredReviews.length} reviews {selectedRatingFilter !== "ALL" ? `(filtered by ${selectedRatingFilter}★)` : ""}
                            </span>
                        </div>

                        {/* Filter Bar */}
                        <div className="col-lg-7 d-flex align-items-center justify-content-lg-end gap-2 flex-wrap">
                            <span className="text-muted small text-uppercase fw-semibold me-1" style={{ fontSize: "0.75rem", letterSpacing: "1px" }}>Filter:</span>
                            <button
                                type="button"
                                className="btn btn-sm rounded-pill px-3 shadow-none"
                                style={{
                                    backgroundColor: selectedRatingFilter === "ALL" ? "#B85C6E" : "#f8f9fa",
                                    color: selectedRatingFilter === "ALL" ? "#ffffff" : "#6c757d",
                                    border: selectedRatingFilter === "ALL" ? "none" : "1px solid #dee2e6",
                                    fontSize: "0.85rem"
                                }}
                                onClick={() => handleFilterChange("ALL")}
                            >
                                All
                            </button>
                            {[5, 4, 3, 2, 1].map((star) => (
                                <button
                                    key={star}
                                    type="button"
                                    className="btn btn-sm rounded-pill px-3 shadow-none"
                                    style={{
                                        backgroundColor: selectedRatingFilter === star ? "#B85C6E" : "#f8f9fa",
                                        color: selectedRatingFilter === star ? "#ffffff" : "#6c757d",
                                        border: selectedRatingFilter === star ? "none" : "1px solid #dee2e6",
                                        fontSize: "0.85rem"
                                    }}
                                    onClick={() => handleFilterChange(star)}
                                >
                                    {star}★
                                </button>
                            ))}
                        </div>
                    </motion.div>

                    {/* Reviews Content Grid */}
                    {loading ? (
                        <div className="text-center py-5">
                            <p className="text-muted">Loading reviews...</p>
                        </div>
                    ) : filteredReviews.length === 0 ? (
                        <div className="text-center py-5 bg-white rounded-4 shadow-sm border border-light">
                            <p className="text-muted mb-0">No reviews found for this filter.</p>
                        </div>
                    ) : (
                        <>
                            <div className="row g-4">
                                {currentReviews.map((review) => (
                                    <div className="col-md-6 review-card-stagger" key={review.id}>
                                        <div
                                            className="bg-white rounded-4 shadow-sm p-4 h-100 border border-light d-flex flex-column justify-content-between"
                                        >
                                            <div>
                                                <Stars rating={review.rating} />
                                                <p className="mt-3 mb-4 text-muted" style={{ fontStyle: "italic" }}>
                                                    {review.comment}
                                                </p>
                                            </div>

                                            <div className="d-flex justify-content-between align-items-center pt-3 border-top">
                                                <div>
                                                    <h6 className="mb-1 fw-bold text-dark" style={{ fontFamily: "serif" }}>
                                                        {review.username || "Anonymous"}
                                                    </h6>
                                                    <small className="text-muted">
                                                        Verified Customer
                                                    </small>
                                                </div>

                                                <small className="text-muted">
                                                    {new Date(review.createdAt).toLocaleDateString()}
                                                </small>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination Controls matching Products Page style */}
                            {totalPages > 1 && (
                                <nav className="d-flex justify-content-center mt-5">
                                    <ul className="pagination">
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

                    <div className="text-center mt-5">
                        <Link
                            to="/products"
                            className="btn rounded-pill px-4 py-2 shadow-sm"
                            style={{
                                color: "#B85C6E",
                                border: "1px solid #B85C6E",
                                backgroundColor: "transparent",
                                transition: "all 0.3s ease"
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.backgroundColor = "#B85C6E";
                                e.currentTarget.style.color = "#ffffff";
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.backgroundColor = "transparent";
                                e.currentTarget.style.color = "#B85C6E";
                            }}
                        >
                            Explore Our Products
                        </Link>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}