




















"use client";

import { useState } from "react";

const departments = [
    { label: "IT-Trade Finance & SCF (171)", value: "171" },
    { label: "IT-Corporate & SME Loans (450)", value: "450" },
    { label: "IT-Retail Loans (382)", value: "382" },
    { label: "IT-Agri Tech (462)", value: "462" },
    { label: "IT-Tech Operations Loans (476)", value: "476" },
    { label: "IT-Special Projects - Government (375)", value: "375" },
    { label: "IT-Special Projects - Audit & Websites (394)", value: "394" },
    { label: "IT-Regulatory Applications (475)", value: "475" },
    { label: "IT-Special Projects – Resources (418)", value: "418" },
    { label: "IT-JVs & Partnerships (488)", value: "488" },
    { label: "IT-Core Banking-Tech Operations (162) ", value: "162" },
    { label: "IT-Core Banking-Operations (164)", value: "164" },
    { label: "IT-Development-Core Banking (166)", value: "166" },
    { label: "IT-Financial Inclusion & Government Schemes (411)", value: "411" },
    { label: "IT-Core Banking-Tech Revamp (481)", value: "481" },
    { label: "IT-Foreign Offices (160)", value: "160" },
    { label: "IT Treasury Support And Services (402)", value: "402" },
    { label: "IT – FO Tech Ops (441)", value: "441" },
    { label: "IT-RRBs & SUBSIDIARIES (468)", value: "468" },
    { label: "IT-YONO Business (467)", value: "467" },
    { label: "IT-CMP (448)", value: "448" },
    { label: "IT-E-Pay & Payment Gateway (429)", value: "429" },
    { label: "IT-Facility & Office Administration (141)", value: "141" },
    { label: "IT-Human Resources (412)", value: "412" },
    { label: "IT-HRMS (378)", value: "378" },
    { label: "IT-Internet Banking (408)", value: "408" },
    { label: "IT-UPI (407)", value: "407" },
    { label: "IT-ATM (405)", value: "405" },
    { label: "IT-Payment System (172)", value: "172" },
    { label: "IT-DMO (446)", value: "446" },
    { label: "IT-Business Intelligence & RFAA (409)", value: "409" },
    { label: "IT-Data Warehouse (161)", value: "161" },
    { label: "IT-CRM (426)", value: "426" },
    { label: "IT-Data Centre & Operations (168)", value: "168" },
    { label: "IT-Network Technology (480)", value: "480" },
    { label: "IT-Network Operation (479)", value: "479" },
    { label: "IT–Cloud Solutions (484)", value: "484" },
    { label: "IT-Platform Engineering - I (398)", value: "398" },
    { label: "IT-Platform Engineering - II (410)", value: "410" },
    { label: "IT Platform Engineering- III (482)", value: "482" },
    { label: "IT-YONO- Infra & Operations (423)", value: "423" },
    { label: "IT-YONO DEVELOPMENT (439)", value: "439" },
    { label: "IT-YONO 2.0 Development (465)", value: "465" },
    { label: "IT-YONO 2.0 Ops (478)", value: "478" },
    { label: "IT-YONO 2.0 Foundation Services & Infra (477)", value: "477" },
    { label: "IT-Enterprise Integration Services (437)", value: "437" },
    { label: "IT-Enterprise & Technology Architecture (401)", value: "401" },
    { label: "IT-Software Factory (413)", value: "413" },
    { label: "IT-Software Factory Infra & OPS (485)", value: "485" },
    { label: "IT-Governance (470)", value: "470" },
    { label: "IT-ROC-Process & Control (483)", value: "483" },
    { label: "IT-Partner Relationship (377)", value: "377" },
    { label: "IT-Project Management Dept & Strategic Coordination (466)", value: "466" },
    { label: "IT-Complaints Management (385)", value: "385" },
    { label: "IT-Digital Channel Reconciliation Department (415)", value: "415" },
    { label: "IT-Contact Centre Operations (457)", value: "457" },
    { label: "IT-Operations and Settlement Department (416)", value: "416" },
    { label: "IT-Quality Assurance CoE (396)", value: "396" },
];

const userTypes = [
    { label: "Admin", value: "1" },
    { label: "user", value: "3" }
];

export default function AdminUserCreateView() {

    const [form, setForm] = useState({
        username: "",
        firstName: "",
        lastName: "",
        departmentCode: "",
        userType: "",
        default_password: ""
    });

    const [response, setResponse] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {

        setLoading(true);
        setError("");
        setResponse(null);

        try {

            const res = await fetch(`${BASE_URL}/admin/users`, { credentials: "include", method: "POST", headers: { "Content-Type": "application/json", },
                body: JSON.stringify(form)
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.detail || "Unable to create user");
                return;
            }

            setResponse(data);

        } catch (err) {
            setError("Server connection failed");
        } finally {
            setLoading(false);
        }
    };

    const copyPassword = () => {
        navigator.clipboard.writeText(response?.temporary_password);
        alert("Temporary password copied");
    };

    return (

        <div style={pageWrapper}>

            <div style={card}>

                <div style={cardHeader}>
                    <h2 style={title}>Create New User</h2>
                    <p style={subtitle}>
                        Create a system user and generate a temporary password.
                    </p>
                </div>

                <div style={formGrid}>

                    <Input label="Username" name="username" value={form.username} onChange={handleChange} />
                    <Input label="First Name" name="firstName" value={form.firstName} onChange={handleChange} />

                    <Input label="Last Name" name="lastName" value={form.lastName} onChange={handleChange} />

                    <div style={field}>
                        <label style={label}>Department</label>
                        <select
                            name="departmentCode"
                            value={form.departmentCode}
                            onChange={handleChange}
                            style={input}
                        >
                            <option value="">Select Department</option>
                            {departments.map(dep => (
                                <option key={dep.value} value={dep.value}>
                                    {dep.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div style={field}>
                        <label style={label}>User Type</label>
                        <select
                            name="userType"
                            value={form.userType}
                            onChange={handleChange}
                            style={input}
                        >
                            <option value="">Select User Type</option>
                            {userTypes.map(type => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    <Input
                        label="Default Password (Optional)"
                        name="default_password"
                        value={form.default_password}
                        onChange={handleChange}
                    />

                </div>

                <div style={buttonRow}>
                    <button
                        onClick={handleSubmit}
                        disabled={loading}
                        style={submitButton}
                    >
                        {loading ? "Creating User..." : "Create User"}
                    </button>
                </div>

            </div>

            {/* SUCCESS RESULT */}

            {response && (
                <div style={successCard}>

                    <h3 style={{ marginBottom: 15 }}>User Created Successfully</h3>

                    <table style={table}>
                        <tbody>

                            <Row label="Username" value={response.username} />
                            <Row label="Name" value={`${response.firstName} ${response.lastName}`} />
                            <Row label="Department" value={response.departmentCode} />
                            <Row label="User Type" value={response.userType} />

                            <tr>
                                <td style={tableLabel}>Temporary Password</td>
                                <td style={tableValue}>
                                    <span style={passwordText}>
                                        {response.temporary_password}
                                    </span>

                                    <button onClick={copyPassword} style={copyButton}>
                                        Copy
                                    </button>

                                </td>
                            </tr>

                        </tbody>
                    </table>

                    <p style={{ marginTop: 15 }}>{response.message}</p>

                </div>
            )}

            {error && (
                <div style={errorBox}>
                    {typeof error === "string" ? error : JSON.stringify(error)}
                </div>
            )}

        </div>
    );
}

/* Reusable Components */

function Input({ label: lbl, name, value, onChange }) {
    return (
        <div style={field}>
            <label style={label}>{lbl}</label>
            <input
                name={name}
                value={value}
                onChange={onChange}
                style={input}
            />
        </div>
    );
}

function Row({ label: lbl, value }) {
    return (
        <tr>
            <td style={tableLabel}>{lbl}</td>
            <td style={tableValue}>{value}</td>
        </tr>
    );
}

/* Styles */

const pageWrapper = {
    padding: "40px",
    maxWidth: "900px"
};

const card = {
    background: "#ffffff",
    borderRadius: "10px",
    padding: "35px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
    marginBottom: "30px"
};

const cardHeader = {
    marginBottom: "25px"
};

const title = {
    fontSize: "22px",
    fontWeight: "700"
};

const subtitle = {
    color: "#64748b",
    fontSize: "14px"
};

const formGrid = {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px"
};

const field = {
    display: "flex",
    flexDirection: "column"
};

const label = {
    marginBottom: "6px",
    fontWeight: "600",
    fontSize: "13px"
};

const input = {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #cbd5e1",
    fontSize: "14px"
};

const buttonRow = {
    marginTop: "30px"
};

const submitButton = {
    padding: "12px 20px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer"
};

const successCard = {
    padding: "25px",
    background: "#f0fdf4",
    border: "1px solid #16a34a",
    borderRadius: "8px"
};

const table = {
    width: "100%",
    borderCollapse: "collapse"
};

const tableLabel = {
    padding: "10px",
    fontWeight: "600",
    width: "200px"
};

const tableValue = {
    padding: "10px"
};

const passwordText = {
    fontWeight: "700",
    color: "#2563eb",
    marginRight: "10px"
};

const copyButton = {
    padding: "4px 10px",
    fontSize: "12px",
    cursor: "pointer"
};

const errorBox = {
    marginTop: "20px",
    padding: "15px",
    borderRadius: "6px",
    border: "1px solid #ef4444",
    background: "#fef2f2"
};

