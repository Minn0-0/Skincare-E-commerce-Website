import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import {
    getAllCustomers,
    deleteCustomer
} from "../api/AdminAccountApi";
import type { UserDto } from "../dto/Dto.ts";

export default function AdminCustomersSection() {
    const [users, setUsers] = useState<UserDto[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    const itemsPerPage = 5;
    const totalPages = Math.ceil(users.length / itemsPerPage);
    const currentUsers = users.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const loadCustomers = async () => {
        try {
            setLoading(true);
            setUsers(await getAllCustomers());
            setError("");
        } catch {
            setError("Failed to load customer accounts.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadCustomers();
    }, []);

    const handleDelete = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this customer account?")) {
            return;
        }

        setError("");
        setMessage("");

        try {
            await deleteCustomer(id);
            setUsers(current => current.filter(user => user.id !== id));
            setMessage("Customer account deleted successfully.");

            if (currentPage > 1 && currentUsers.length === 1) {
                setCurrentPage(prev => prev - 1);
            }
        } catch {
            setError("Failed to delete customer account.");
        }
    };

    return (
        <div>
            <h3 className="mb-4">Customer Management</h3>

            {message && <div className="alert alert-success">{message}</div>}
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="card border-0 shadow-sm">
                <div className="card-body">
                    <h5 className="mb-3">Customer Accounts</h5>

                    {loading ? (
                        <p>Loading customer accounts...</p>
                    ) : users.length === 0 ? (
                        <p>No customer accounts found.</p>
                    ) : (
                        <>
                            <div className="table-responsive">
                                <table className="table table-hover align-middle">
                                    <thead>
                                    <tr>
                                        <th>Username</th>
                                        <th>Email</th>
                                        <th>Phone</th>
                                        <th>Address</th>
                                        <th>Action</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {currentUsers.map(user => (
                                        <tr key={user.id}>
                                            <td>{user.username}</td>
                                            <td>{user.email}</td>
                                            <td>{user.phoneNumber}</td>
                                            <td>{user.address}</td>
                                            <td>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => handleDelete(user.id)}
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>

                            {totalPages > 1 && (
                                <nav className="mt-4" aria-label="Customer accounts pagination">
                                    <ul className="pagination justify-content-center mb-0">
                                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                                            <button
                                                className="page-link shadow-none rounded-start-pill px-3"
                                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                                disabled={currentPage === 1}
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
                                                disabled={currentPage === totalPages}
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
                </div>
            </div>
        </div>
    );
}