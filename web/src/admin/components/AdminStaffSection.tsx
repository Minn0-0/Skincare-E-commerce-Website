import { useEffect, useState } from "react";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import {
    getAllStaff,
    createStaff,
    deleteStaff
} from "../api/AdminAccountApi";
import type {CreateStaffDto, StaffDto} from "../dto/Dto.ts";

const emptyForm: CreateStaffDto = {
    username: "",
    email: "",
    password: "",
    phoneNumber: "",
    address: "",
    department: ""
};

export default function AdminStaffSection() {
    const [staffList, setStaffList] = useState<StaffDto[]>([]);
    const [formData, setFormData] = useState<CreateStaffDto>(emptyForm);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const totalPages = Math.ceil(staffList.length / itemsPerPage);

    const currentStaff = staffList.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const loadStaff = async () => {
        try {
            setLoading(true);
            setStaffList(await getAllStaff());
            setError("");
        } catch {
            setError("Failed to load staff accounts.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadStaff();
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setMessage("");

        try {
            await createStaff(formData);
            setFormData({ ...emptyForm });
            setMessage("Staff account created successfully.");
            await loadStaff();
        } catch {
            setError("Failed to create staff account.");
        }
    };

    const handleDelete = async (id: string) => {
        if (!window.confirm("Are you sure you want to delete this staff account?")) {
            return;
        }

        setError("");
        setMessage("");

        try {
            await deleteStaff(id);
            setStaffList(current => current.filter(staff => staff.id !== id));
            setMessage("Staff account deleted successfully.");
        } catch {
            setError("Failed to delete staff account.");
        }
    };

    return (
        <div>
            <h3 className="mb-4">Staff Management</h3>

            {message && <div className="alert alert-success">{message}</div>}
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="row g-4 align-items-start">
                {/* Create Staff Account - Left */}
                <div className="col-lg-5">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body p-4">
                            <h5 className="mb-4">Create Staff Account</h5>

                            <form onSubmit={handleCreate}>
                                <div className="row">
                                    <div className="col-12 mb-3">
                                        <label className="form-label">Username</label>
                                        <input
                                            className="form-control"
                                            name="username"
                                            value={formData.username}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12 mb-3">
                                        <label className="form-label">Email</label>
                                        <input
                                            className="form-control"
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12 mb-3">
                                        <label className="form-label">Password</label>
                                        <input
                                            className="form-control"
                                            type="password"
                                            name="password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12 mb-3">
                                        <label className="form-label">Phone Number</label>
                                        <input
                                            className="form-control"
                                            name="phoneNumber"
                                            value={formData.phoneNumber}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12 mb-3">
                                        <label className="form-label">Address</label>
                                        <input
                                            className="form-control"
                                            name="address"
                                            value={formData.address}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-12 mb-4">
                                        <label className="form-label">Department</label>
                                        <input
                                            className="form-control"
                                            name="department"
                                            value={formData.department}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <button type="submit" className="btn btn-primary w-100">
                                    Create Staff
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Staff Accounts - Right */}
                <div className="col-lg-7">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h5 className="mb-4">Staff Accounts</h5>

                            {loading ? (
                                <p>Loading staff accounts...</p>
                            ) : staffList.length === 0 ? (
                                <p>No staff accounts found.</p>
                            ) : (
                                <div className="table-responsive">
                                    <table className="table table-hover align-middle">
                                        <thead>
                                        <tr>
                                            <th>Username</th>
                                            <th>Email</th>
                                            <th>Phone</th>
                                            <th>Department</th>
                                            <th>Action</th>
                                        </tr>
                                        </thead>

                                        <tbody>
                                        {currentStaff.map(staff => (
                                            <tr key={staff.id}>
                                                <td>{staff.username}</td>
                                                <td>{staff.email}</td>
                                                <td>{staff.phoneNumber}</td>
                                                <td>{staff.department}</td>
                                                <td>
                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() => handleDelete(staff.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                        </tbody>
                                    </table>
                                    {totalPages > 1 && (
                                        <nav className="mt-4" aria-label="Staff accounts pagination">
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
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}