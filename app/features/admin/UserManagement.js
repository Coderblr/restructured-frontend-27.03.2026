
"use client";

import { useEffect, useState } from "react";

export default function UserManagement({ onViewUser, onViewLogs }) {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
    const usersPerPage = 10;

useEffect(() => {
        fetchUsers();
    }, []);

    /* ===================== */
    /* FETCH USERS (REAL API) */
    /* ===================== */
    async function fetchUsers() {
        setLoading(true);
        setError("");

        try {
            const res = await fetch(`${BASE_URL}/admin/users`, {
                headers: {
                },
            });

            if (!res.ok) throw new Error("Failed to load users");

            const data = await res.json();
            setUsers(Array.isArray(data) ? data : []);
        } catch {
            setError("Failed to load users");
            setUsers([]);
        } finally {
            setLoading(false);
        }
    }

    /* ===================== */
    /* ENABLE / DISABLE USER */
    /* ===================== */
    async function toggleUserStatus(username, currentDisabled) {
        // Optimistic UI update
        setUsers(prev =>
            prev.map(u =>
                u.username === username
                    ? { ...u, disabled: !currentDisabled }
                    : u
            )
        );

        try {
            const res = await fetch(
                `${BASE_URL}/admin/users/status?username=${username}&disabled=${!currentDisabled}`,
                { credentials: "include", method: "POST", headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            if (!res.ok) throw new Error("Update failed");
        } catch {
            setError("Failed to update user status");
            fetchUsers(); // rollback
        }
    }

    // Pagination logic
    const totalPages = Math.ceil(users.length / usersPerPage);
    const indexOfLastUser = currentPage * usersPerPage;
    const indexOfFirstUser = indexOfLastUser - usersPerPage;
    const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);

    return (
        <div style={page}>
            <h1 style={heading}>User Management</h1>
            <p style={subHeading}>Manage user access and status</p>

            {loading && <div>Loading users...</div>}
            {error && <div style={errorAlert}>{error}</div>}

            <div style={card}>
                <table style={table}>
                    <thead>
                        <tr>
                            <th style={tableHeaderCell}>#</th>
                            <th style={tableHeaderCell}>Username</th>
                            <th style={tableHeaderCell}>Full Name</th>
                            <th style={tableHeaderCell}>Department</th>
                            <th style={tableHeaderCell}>Status</th>
                            <th style={tableHeaderCell}>Action</th>
                            <th style={tableHeaderCell}>Logs</th>
                        </tr>
                    </thead>

                    <tbody>
                        {currentUsers.map((u, i) => (
                            <tr key={u.username} style={tableRow}>
                                <td style={tableCell}>{indexOfFirstUser + i + 1}</td>

                                <td style={tableCell}>
                                    <button
                                        onClick={() => onViewUser && onViewUser(u)}
                                        style={usernameBtn}
                                    >
                                        {u.username}
                                    </button>
                                </td>

                                <td style={tableCell}>{u.firstName} {u.lastName}</td>
                                <td style={tableCell}>{u.departmentCode}</td>

                                <td style={tableCell}>
                                    <span style={statusBadge(!u.disabled)}>
                                        {u.disabled ? "Disabled" : "Enabled"}
                                    </span>
                                </td>

                                <td style={tableCell}>
                                    <button
                                        style={{
                                            ...actionButton,
                                            backgroundColor: u.disabled ? "#10b981" : "#ef4444",
                                        }}
                                        onClick={() =>
                                            toggleUserStatus(u.username, u.disabled)
                                        }
                                    >
                                        {u.disabled ? "Enable" : "Disable"}
                                    </button>
                                </td>

                                <td style={tableCell}>
                                    <button
                                        onClick={() => onViewLogs && onViewLogs(u)}
                                        style={{ ...actionButton, backgroundColor: "#2563eb" }}
                                    >
                                        View Logs
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {users.length === 0 && !loading && (
                    <div>No users found</div>
                )}

                {users.length > 0 && (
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
/* STYLES */
/* ===================== */

const page = {
    padding: "32px",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
};

const heading = {
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "4px",
};

const subHeading = {
    fontSize: "14px",
    color: "#64748b",
    // marginBottom: "24px",
};

const card = {
    background: "#fff",
    padding: "24px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.05)",
    // marginBottom: "24px",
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

const usernameBtn = {
    background: "transparent",
    border: "none",
    color: "#1d4ed8",
    cursor: "pointer",
    fontWeight: "600",
};

const statusBadge = enabled => ({
    padding: "4px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "600",
    backgroundColor: enabled ? "#ecfdf5" : "#fef2f2",
    color: enabled ? "#065f46" : "#991b1b",
    border: `1px solid ${enabled ? "#6ee7b7" : "#fecaca"}`,
});

const actionButton = {
    padding: "6px 12px",
    borderRadius: "6px",
    border: "none",
    color: "#fff",
    fontSize: "12px",
    fontWeight: "600",
    cursor: "pointer",
};

const errorAlert = {
    backgroundColor: "#fef2f2",
    color: "#dc2626",
    padding: "12px",
    borderRadius: "6px",
    marginBottom: "16px",
};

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

