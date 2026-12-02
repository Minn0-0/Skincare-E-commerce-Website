import { useState } from "react";
import { FiMail, FiUser, FiMessageSquare, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import type {UserHelpDto} from "./dto/StaffOrderDto.ts";

interface StaffUserHelpSectionProps {
    userHelps: UserHelpDto[];
    loadingUserHelp: boolean;
}

export default function StaffUserHelpSection({userHelps, loadingUserHelp}: StaffUserHelpSectionProps) {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 4;
    const totalPages = Math.ceil(userHelps.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentUserHelps = userHelps.slice(startIndex, startIndex + itemsPerPage);

    if (loadingUserHelp) {
        return <div className="text-center py-5 text-muted">Loading user messages...</div>;
    }

    if (userHelps.length === 0) {
        return (
            <div className="text-center py-5">
                <FiMessageSquare size={42} className="text-muted mb-3" />
                <h5 className="fw-bold">No Messages</h5>
                <p className="text-muted mb-0">There are no user help requests yet.</p>
            </div>
        );
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h4 className="fw-bold mb-1" style={{fontFamily: "serif"}}>User Messages</h4>
                    <p className="text-muted mb-0 small">Customer questions and support requests</p>
                </div>
                <span className="badge rounded-pill px-3 py-2" style={{backgroundColor: "#f7e8eb", color: "#9f4f60"}}>
                    {userHelps.length} Messages
                </span>
            </div>

            <div className="row g-4">
                {currentUserHelps.map((help) => (
                    <div className="col-12 col-lg-6" key={`${help.email}-${help.subject}`}>
                        <div className="card h-100 border-0 shadow-sm rounded-4" style={{backgroundColor: "#fffdfd"}}>
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-start mb-4">
                                    <div className="d-flex align-items-center gap-3">
                                        <div className="rounded-circle d-flex align-items-center justify-content-center" style={{width: "46px", height: "46px", backgroundColor: "#f7e8eb", color: "#b85c6e"}}>
                                            <FiUser size={20} />
                                        </div>
                                        <div>
                                            <h6 className="fw-bold mb-1">{help.name}</h6>
                                            <div className="d-flex align-items-center gap-1 text-muted small">
                                                <FiMail size={13} />
                                                {help.email}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="border-top pt-3">
                                    <span className="text-uppercase small fw-semibold" style={{color: "#b85c6e", letterSpacing: "1px"}}>
                                        Subject
                                    </span>
                                    <h5 className="fw-bold mt-2 mb-3" style={{fontFamily: "serif"}}>
                                        {help.subject}
                                    </h5>

                                    <div className="rounded-4 p-3" style={{backgroundColor: "#faf5f6"}}>
                                        <div className="d-flex gap-2">
                                            <FiMessageSquare size={17} style={{color: "#b85c6e", flexShrink: 0, marginTop: "3px"}} />
                                            <p className="mb-0 text-secondary" style={{lineHeight: "1.7"}}>
                                                {help.message}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {totalPages > 1 && (
                <div className="d-flex justify-content-center align-items-center gap-2 mt-5">
                    <button
                        className="btn rounded-circle d-flex align-items-center justify-content-center"
                        style={{width: "38px", height: "38px", border: "1px solid #ead5d9"}}
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        <FiChevronLeft />
                    </button>

                    {Array.from({length: totalPages}, (_, index) => index + 1).map((page) => (
                        <button
                            key={page}
                            className="btn rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                                width: "38px",
                                height: "38px",
                                backgroundColor: currentPage === page ? "#b85c6e" : "white",
                                color: currentPage === page ? "white" : "#555",
                                border: "1px solid #ead5d9"
                            }}
                            onClick={() => setCurrentPage(page)}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        className="btn rounded-circle d-flex align-items-center justify-content-center"
                        style={{width: "38px", height: "38px", border: "1px solid #ead5d9"}}
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        <FiChevronRight />
                    </button>
                </div>
            )}
        </div>
    );
}