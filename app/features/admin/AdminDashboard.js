
'use client';
import { useEffect, useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function AdminDashboard() {
    const [response, setResponse] = useState(null);
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);

    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
    const usersPerPage = 10;

    //  // Safe access for Next.js
useEffect(() => {
        fetchAdminDashboard();
        fetchAllUsers();
    }, []);

    async function fetchAdminDashboard() {
        setLoading(true);
        try {
            const res = await fetch(`${BASE_URL}/admin/dashboard`, { credentials: "include", method: "POST", headers: {
                    Accept: "application/json",
                },
            });

            if (!res.ok) throw new Error("Failed to load dashboard");
            const data = await res.json();
            setResponse(data);
        } catch (err) {
            setError(err.message || "Failed to load dashboard");
        } finally {
            setLoading(false);
        }
    }

    async function fetchAllUsers() {
        try {
            const res = await fetch(`${BASE_URL}/admin/users`, { credentials: "include", method: "POST", headers: {
                    Accept: "application/json",
                },
            });

            if (!res.ok) throw new Error("Failed to load users");
            const data = await res.json();
            setUsers(data);
        } catch (err) {
            setError(err.message || "Failed to load users");
        }
    }

    const filteredUsers = users.filter((u) =>
        `${u.username} ${u.firstName} ${u.lastName}`
            .toLowerCase()
            .includes(search.toLowerCase())
    );

    // Pagination logic
    const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

    return (
        <div style={page}>
            {/* HEADER */}
            <h1 style={heading}>Admin Dashboard</h1>

            {loading && <div>Loading...</div>}
            {error && <div>{error}</div>}

            {/* DASHBOARD INFO */}
            {response && (
                <div style={card}>
                    <h2 style={cardTitle}>{response.message}</h2>
                    <p style={mutedText}>
                        Logged in as {response.username}
                    </p>
                </div>
            )}

            {/* USERS SECTION */}
            <div style={card}>
                <div style={tableHeader}>
                    <h2 style={cardTitle}>User Management</h2>
                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCurrentPage(1);
                        }}
                        style={searchInput}
                    />
                </div>

                <table style={table}>
                    <thead>
                        <tr>
                            <th style={tableHeaderCell}>#</th>
                            <th style={tableHeaderCell}>Username</th>
                            <th style={tableHeaderCell}>Full Name</th>
                            <th style={tableHeaderCell}>Department</th>
                            <th style={tableHeaderCell}>Role</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentUsers.map((user, index) => (
                            <tr key={user.username} style={tableRow}>
                                <td style={tableCell}>{indexOfFirstUser + index + 1}</td>
                                <td style={{ ...tableCell, ...usernameCell }}>{user.username}</td>
                                <td style={tableCell}>{user.firstName} {user.lastName}</td>
                                <td style={tableCell}>{user.departmentCode}</td>
                                <td style={tableCell}>
                                    <span style={badge(user.role)}>{user.role}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {filteredUsers.length === 0 && (
                    <div>No users found</div>
                )}

                {/* Pagination */}
                {filteredUsers.length > 0 && (
                    <div style={paginationContainer}>
                        <button
                            onClick={() => setCurrentPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            style={paginationButton}
                        >
                            Previous
                        </button>
                        <span style={paginationInfo}>
                            Page {currentPage} of {totalPages}
                        </span>
                        <button
                            onClick={() => setCurrentPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            style={paginationButton}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

/* ===================== */
/* 🎨 UI STYLES */
/* ===================== */

const page = {
    padding: "32px",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
};

const heading = {
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "24px",
};

const card = {
    background: "#fff",
    padding: "24px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    marginBottom: "24px",
};

const cardTitle = {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "0px",
};

const mutedText = {
    color: "#666",
    fontSize: "14px",
};

const tableHeader = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
};

const searchInput = {
    padding: "8px 12px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minWidth: "260px",
    fontSize: "14px",
};

const table = {
    width: "100%",
    borderCollapse: "collapse",
};

const tableHeaderCell = {
    padding: "12px",
    textAlign: "left",
    borderBottom: "2px solid #e5e7eb",
    fontWeight: "600",
};

const tableRow = {
    borderBottom: "1px solid #e5e7eb",
};

const tableCell = {
    padding: "12px",
};

const usernameCell = {
    fontWeight: "600",
    color: "#1d4ed8",
};

const badge = role => ({
    padding: "4px 10px",
    borderRadius: "12px",
    fontSize: "12px",
    fontWeight: "500",
    textTransform: "capitalize",
    backgroundColor: role === "admin" ? "#fee2e2" : "#e0f2fe",
    color: role === "admin" ? "#991b1b" : "#075985",
});

const paginationContainer = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "16px",
    marginTop: "20px",
};

const paginationButton = {
    padding: "8px 16px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    backgroundColor: "#fff",
    fontSize: "14px",
    cursor: "pointer",
};

const paginationInfo = {
    fontSize: "14px",
    fontWeight: "500",
};


