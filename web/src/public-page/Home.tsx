import Header from "./Header.tsx";
import Footer from "./Footer.tsx";
import home from "../assets/images/home.jpg";

export default function HomePage() {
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
                        opacity: 0; /* Prevents the flash by keeping it hidden until the animation starts */
                        animation: slideUpFade 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    }

                    .image-zoom-hover {
                        transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
                    }

                    .image-zoom-hover:hover {
                        transform: scale(1.04);
                    }
                `}
            </style>

            <Header />
            <main>
                {/* Hero Section */}
                <section className="py-5" style={{ backgroundColor: "#FDF6F5" }}>
                    <div className="container py-5">
                        <div className="row align-items-center">

                            {/* Text Content with Slide-Up Animation */}
                            <div className="col-lg-6 animate-slide-up">
                                <p className="text-uppercase fw-semibold tracking-wide" style={{ color: "#D4838F", letterSpacing: "2px", fontSize: "0.85rem" }}>
                                    ✨ Beautiful skin starts here
                                </p>

                                <h1 className="display-4 fw-light text-dark mb-4" style={{ fontFamily: "serif" }}>
                                    Simple skincare.
                                    <br />
                                    <span className="fw-bold" style={{ color: "#B85C6E" }}>Beautiful results.</span>
                                </h1>

                                <p className="lead text-muted mt-3 mb-4" style={{ fontSize: "1.05rem" }}>
                                    Discover curated luxury skincare formulas crafted
                                    to elevate your daily ritual and reveal your
                                    skin's natural radiance.
                                </p>

                                <div className="mt-4">
                                    <a
                                        href="/products"
                                        className="btn btn-lg px-5 py-3 rounded-pill text-white shadow-sm"
                                        style={{ backgroundColor: "#B85C6E", border: "none", transition: "all 0.3s ease" }}
                                    >
                                        Explore Collection
                                    </a>
                                </div>
                            </div>

                            {/* Image Container with Slide-Up Animation & Hover Zoom */}
                            <div className="col-lg-6 text-center mt-5 mt-lg-0 animate-slide-up" style={{ animationDelay: "0.2s" }}>
                                <div className="rounded-5 shadow-sm position-relative overflow-hidden"
                                     style={{ height: "420px", backgroundColor: "#F7EBEB", border: "1px solid rgba(184, 92, 110, 0.15)" }}
                                >
                                    <img
                                        src={home}
                                        alt="Skincare products"
                                        className="w-100 h-100 image-zoom-hover"
                                        style={{ objectFit: "cover" }}
                                    />
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

                {/* More sections will come here */}
            </main>

            <Footer />
        </>
    );
}