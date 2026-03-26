

"use client";

import { useState } from "react";
import { validation } from "../../utils/validation";

export default function RegisterPage({ onNavigate }) {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [departmentCode, setDepartmentCode] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});
    const [isSuccess, setIsSuccess] = useState(false);
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const getPasswordScore = (pass) => {
        if (!pass) return 0;
        let score = 0;
        if (pass.length >= 8 && pass.length <= 20) score++;
        if (/[A-Z]/.test(pass)) score++;
        if (/[a-z]/.test(pass)) score++;
        if (/[0-9]/.test(pass)) score++;
        if (/[^a-zA-Z0-9]/.test(pass)) score++;
        return score;
    };

    const strengthColors = ["#e0e0e0", "#ef4444", "#f97316", "#eab308", "#84cc16", "#22c55e"];
    const strengthLabels = ["", "Very Weak", "Weak", "Fair", "Good", "Strong"];

    const handleUsernameChange = (e) => {
        const val = e.target.value;
        setUsername(val);
        if (val) setErrors(prev => ({ ...prev, username: validation.username(val) }));
        else setErrors(prev => ({ ...prev, username: "" }));
    };

    const handleFirstNameChange = (e) => {
        const val = e.target.value;
        setFirstName(val);
        if (val) setErrors(prev => ({ ...prev, firstName: validation.firstName(val) }));
        else setErrors(prev => ({ ...prev, firstName: "" }));
    };

    const handleLastNameChange = (e) => {
        const val = e.target.value;
        setLastName(val);
        if (val) setErrors(prev => ({ ...prev, lastName: validation.lastName(val) }));
        else setErrors(prev => ({ ...prev, lastName: "" }));
    };

    const handlePasswordChange = (e) => {
        const val = e.target.value;
        setPassword(val);
        if (val) setErrors(prev => ({ ...prev, password: validation.password(val) }));
        else setErrors(prev => ({ ...prev, password: "" }));

        if (confirmPassword) {
            setErrors(prev => ({ ...prev, confirmPassword: validation.confirmPassword(val, confirmPassword) }));
        }
    };

    const handleConfirmPasswordChange = (e) => {
        const val = e.target.value;
        setConfirmPassword(val);
        if (val) setErrors(prev => ({ ...prev, confirmPassword: validation.confirmPassword(password, val) }));
        else setErrors(prev => ({ ...prev, confirmPassword: "" }));
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        const newErrors = {};

        const usernameError = validation.username(username);
        if (usernameError) newErrors.username = usernameError;

        const firstNameError = validation.firstName(firstName);
        if (firstNameError) newErrors.firstName = firstNameError;

        const lastNameError = validation.lastName(lastName);
        if (lastNameError) newErrors.lastName = lastNameError;

        const passwordError = validation.password(password);
        if (passwordError) newErrors.password = passwordError;

        const confirmPasswordError = validation.confirmPassword(password, confirmPassword);
        if (confirmPasswordError) newErrors.confirmPassword = confirmPasswordError;

        if (!departmentCode) {
            newErrors.departmentCode = "Please select a department";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        setLoading(true);
        setMessage("");

        try {
            const response = await fetch(`${BASE_URL}/user`, {
                credentials: "include", method: "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    username,
                    password,
                    firstName,
                    lastName,
                    departmentCode: departmentCode ? Number(departmentCode) : null,
                }),
            });

            // const data = await response.json();
            let data;
            try {
                data = await response.json();
            } catch {
                data = {};
            }

            if (response.ok) {
                setIsSuccess(true);

                setUsername("");
                setPassword("");
                setConfirmPassword("");
                setFirstName("");
                setLastName("");
                setDepartmentCode("");

                setMessage("Registration successful! Redirecting to login...");
                setTimeout(() => {
                    onNavigate("login");
                    setMessage("");
                }, 2000);
            } else {
                setIsSuccess(false);
                setMessage(`Error: ${data?.detail || "Registration failed"}`);
            }
        } catch (error) {
            setIsSuccess(false);
            setMessage(error.message || "Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>

            {/* LEFT PANEL (Same Text As Your Original Register Page) */}
            <div style={styles.leftPanel}>
                <div style={styles.leftContent}>
                    <h1 style={styles.authLeftTitle}>Join Our Platform</h1>
                    <p style={styles.authLeftSubtitle}>
                        Create an account to start generating test data
                    </p>
                    <div style={styles.authFeatureList}>
                        <div style={styles.authFeature}>✓ Quick Setup Process</div>
                        <div style={styles.authFeature}>✓ Secure Authentication</div>
                        <div style={styles.authFeature}>✓ Full Platform Access</div>
                    </div>

                    <button
                        style={styles.backBtn}
                        onClick={() => onNavigate("welcome")}
                    >
                        <img
                            src="/signin/Group 36286.svg"
                            alt="Back to Home"
                            style={{ width: "250px" }}
                        />
                    </button>
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div style={styles.rightPanel}>

                <img
                    src="/signin/Mask Group 220.png"
                    alt=""
                    style={styles.rightBg}
                />

                <form onSubmit={handleRegister} style={styles.formCard}>

                    <img
                        src="/signin/SBI logo Blue.svg"
                        alt="SBI"
                        style={styles.sbiLogo}
                    />

                    <div style={styles.tag}>
                        QA TGEN
                    </div>

                    <div style={styles.tag1}>
                        Create Account to Continue
                    </div>
                    {/* <div style={styles.logoRow}>
                       
                    </div> */}

                    {/* <h2 style={styles.formTitle}>Create Account</h2> */}

                    {/* USERNAME */}
                    <div style={styles.fieldGroup}>
                        <label style={styles.label}>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={handleUsernameChange}
                            style={{
                                ...styles.input,
                                borderColor: errors.username ? "#ef4444" : username && !errors.username ? "#22c55e" : "#b8cfe8"
                            }}
                            placeholder="7-15 alphanumeric characters"
                            maxLength={15}
                        />
                        {errors.username && (
                            <div style={styles.inlineError}>{errors.username}</div>
                        )}
                    </div>

                    {/* FIRST + LAST */}
                    <div style={styles.formRow}>
                        <div style={styles.fieldGroup}>
                            <label style={styles.label}>First Name</label>
                            <input
                                type="text"
                                value={firstName}
                                onChange={handleFirstNameChange}
                                style={{
                                    ...styles.input,
                                    borderColor: errors.firstName ? "#ef4444" : firstName && !errors.firstName ? "#22c55e" : "#b8cfe8"
                                }}
                                maxLength={30}
                            />
                            {errors.firstName && (
                                <div style={styles.inlineError}>{errors.firstName}</div>
                            )}
                        </div>

                        <div style={styles.fieldGroup}>
                            <label style={styles.label}>Last Name</label>
                            <input
                                type="text"
                                value={lastName}
                                onChange={handleLastNameChange}
                                style={{
                                    ...styles.input,
                                    borderColor: errors.lastName ? "#ef4444" : lastName && !errors.lastName ? "#22c55e" : "#b8cfe8"
                                }}
                                maxLength={30}
                            />
                            {errors.lastName && (
                                <div style={styles.inlineError}>{errors.lastName}</div>
                            )}
                        </div>
                    </div>

                    {/* DEPARTMENT */}
                    <div style={styles.fieldGroup}>
                        <label style={styles.label}>Department Code</label>
                        <select
                            value={departmentCode}
                            onChange={(e) => {
                                setDepartmentCode(e.target.value);
                                setErrors({ ...errors, departmentCode: "" });
                            }}
                            style={styles.input}
                        >
                            <option value="">Select Department</option>
                            <option value="171">IT-Trade Finance & SCF (171)</option>
                            <option value="450">IT-Corporate & SME Loans (450)</option>
                            <option value="382">IT-Retail Loans (382)</option>
                            <option value="462">IT-Agri Tech (462)</option>
                            <option value="476">IT-Tech Operations Loans (476)</option>
                            <option value="375">IT-Special Projects - Government (375)</option>
                            <option value="394">IT-Special Projects - Audit & Websites (394)</option>
                            <option value="475">IT-Regulatory Applications (475)</option>
                            <option value="418">IT-Special Projects – Resources (418)</option>
                            <option value="488">IT-JVs & Partnerships (488)</option>
                            <option value="162">IT-Core Banking-Tech Operations (162)</option>
                            <option value="164">IT-Core Banking-Operations (164)</option>
                            <option value="166">IT-Development-Core Banking (166)</option>
                            <option value="411">IT-Financial Inclusion & Government Schemes (411)</option>
                            <option value="481">IT-Core Banking-Tech Revamp (481)</option>
                            <option value="160">IT-Foreign Offices (160)</option>
                            <option value="402">IT Treasury Support And Services (402)</option>
                            <option value="441">IT – FO Tech Ops (441)</option>
                            <option value="468">IT-RRBs & SUBSIDIARIES (468)</option>
                            <option value="467">IT-YONO Business (467)</option>
                            <option value="448">IT-CMP (448)</option>
                            <option value="429">IT-E-Pay & Payment Gateway (429)</option>
                            <option value="141">IT-Facility & Office Administration (141)</option>
                            <option value="412">IT-Human Resources (412)</option>
                            <option value="378">IT-HRMS (378)</option>
                            <option value="408">IT-Internet Banking (408)</option>
                            <option value="407">IT-UPI (407)</option>
                            <option value="405">IT-ATM (405)</option>
                            <option value="172">IT-Payment System (172)</option>
                            <option value="446">IT-DMO (446)</option>
                            <option value="409">IT-Business Intelligence & RFAA (409)</option>
                            <option value="161">IT-Data Warehouse (161)</option>
                            <option value="426">IT-CRM (426)</option>
                            <option value="168">IT-Data Centre & Operations (168)</option>
                            <option value="480">IT-Network Technology (480)</option>
                            <option value="479">IT-Network Operation (479)</option>
                            <option value="484">IT–Cloud Solutions (484)</option>
                            <option value="398">IT-Platform Engineering - I (398)</option>
                            <option value="410">IT-Platform Engineering - II (410)</option>
                            <option value="482">IT Platform Engineering- III (482)</option>
                            <option value="423">IT-YONO- Infra & Operations (423)</option>
                            <option value="439">IT-YONO DEVELOPMENT (439)</option>
                            <option value="465">IT-YONO 2.0 Development (465)</option>
                            <option value="478">IT-YONO 2.0 Ops (478)</option>
                            <option value="477">IT-YONO 2.0 Foundation Services & Infra (477)</option>
                            <option value="437">IT-Enterprise Integration Services (437)</option>
                            <option value="401">IT-Enterprise & Technology Architecture (401)</option>
                            <option value="413">IT-Software Factory (413)</option>
                            <option value="485">IT-Software Factory Infra & OPS (485)</option>
                            <option value="470">IT-Governance (470)</option>
                            <option value="483">IT-ROC-Process & Control (483)</option>
                            <option value="377">IT-Partner Relationship (377)</option>
                            <option value="466">IT-Project Management Dept & Strategic Coordination (466)</option>
                            <option value="385">IT-Complaints Management (385)</option>
                            <option value="415">IT-Digital Channel Reconciliation Department (415)</option>
                            <option value="457">IT-Contact Centre Operations (457)</option>
                            <option value="416">IT-Operations and Settlement Department (416)</option>
                            <option value="396">IT-Quality Assurance CoE (396)</option>
                        </select>
                        {errors.departmentCode && (
                            <div style={styles.inlineError}>{errors.departmentCode}</div>
                        )}
                    </div>

                    {/* PASSWORD */}
                    <div style={styles.fieldGroup}>
                        <label style={styles.label}>Password</label>
                        <div style={{ position: "relative" }}>
                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={handlePasswordChange}
                                style={{
                                    ...styles.input,
                                    borderColor: errors.password ? "#ef4444" : password && !errors.password ? "#22c55e" : "#b8cfe8"
                                }}
                                maxLength={20}
                                required
                            />
                            <span
                                onClick={() => setShowPassword(!showPassword)}
                                style={styles.eyeIcon}
                            >
                                {showPassword ? "🙈" : "👁️"}
                            </span>
                        </div>

                        {/* Strength Indicator */}
                        {password.length > 0 && (
                            <div style={{ marginTop: '6px' }}>
                                <div style={{ display: 'flex', gap: '4px' }}>
                                    {[1, 2, 3, 4, 5].map(num => (
                                        <div key={num} style={{
                                            height: '4px',
                                            flex: 1,
                                            backgroundColor: getPasswordScore(password) >= num ? strengthColors[getPasswordScore(password)] : '#e2e8f0',
                                            borderRadius: '2px',
                                            transition: 'all 0.3s ease'
                                        }} />
                                    ))}
                                </div>
                                <div style={{
                                    fontSize: '11px',
                                    marginTop: '4px',
                                    color: strengthColors[getPasswordScore(password) === 0 ? 1 : getPasswordScore(password)],
                                    textAlign: 'right',
                                    fontWeight: '600'
                                }}>
                                    {strengthLabels[getPasswordScore(password) === 0 ? 1 : getPasswordScore(password)]}
                                </div>
                            </div>
                        )}

                        {errors.password && (
                            <div style={styles.inlineError}>{errors.password}</div>
                        )}
                    </div>

                    {/* CONFIRM PASSWORD */}
                    <div style={styles.fieldGroup}>
                        <label style={styles.label}>Confirm Password</label>
                        <div style={{ position: "relative" }}>
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={handleConfirmPasswordChange}
                                style={{
                                    ...styles.input,
                                    borderColor: errors.confirmPassword ? "#ef4444" : confirmPassword && !errors.confirmPassword ? "#22c55e" : "#b8cfe8"
                                }}
                                maxLength={20}
                                required
                            />
                            <span
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={styles.eyeIcon}
                            >
                                {showConfirmPassword ? "🙈" : "👁️"}
                            </span>
                        </div>
                        {errors.confirmPassword && (
                            <div style={styles.inlineError}>{errors.confirmPassword}</div>
                        )}
                    </div>

                    {message && (
                        <div
                            style={{
                                ...styles.errorMsg,
                                backgroundColor: isSuccess
                                    ? "#e8f5e9"
                                    : "#ffebee",
                                color: isSuccess
                                    ? "#2e7d32"
                                    : "#c62828",
                            }}
                        >
                            {message}
                        </div>
                    )}

                    <button
                        type="submit"
                        style={styles.loginBtn}
                        disabled={loading}
                    >
                        {loading ? "Creating Account..." : "Create Account"}
                    </button>

                    <div style={styles.loginRow}>
                        <span>Already have an account? </span>
                        <span
                            style={styles.loginLink}
                            onClick={() => onNavigate("login")}
                        >
                            Click here to login
                        </span>
                    </div>

                    <div style={styles.developerStrip}>
                        ©2026 Developed & Maintained by IT-QA CoE, GITC, SBI v1.0
                    </div>

                </form>
            </div>

            {/* BOTTOM IMAGE */}
            {/* <div style={styles.bottomImageWrapper}>
                <img
                    src="/signin/Group 6878.svg"
                    alt="Bottom Decoration"
                    style={styles.bottomImage}
                />
            </div> */}
        </div>
    );
}

/* ===== LOGIN PAGE LAYOUT STYLES REUSED ===== */

const styles = {
    container: {
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        fontFamily: "'Inter', 'Segoe UI', sans-serif",
        overflow: "hidden",
    },

    leftPanel: {
        backgroundColor: "#f0f5fb",
        display: "flex",
        alignItems: "center",
        padding: "48px 40px",
        flex: "0 0 22%",
        minWidth: "260px",
    },

    leftContent: {
        display: "flex",
        flexDirection: "column",
        gap: "16px",
    },

    authLeftTitle: {
        fontSize: "28px",
        fontWeight: "700",
        color: "#003478",
    },

    authLeftSubtitle: {
        fontSize: "15px",
        color: "#4a5568",
    },

    authFeatureList: {
        display: "flex",
        flexDirection: "column",
        gap: "8px",
    },

    authFeature: {
        fontSize: "14px",
        color: "#00A9E0",
    },

    backBtn: {
        marginTop: "20px",
        cursor: "pointer",
        background: "none",
        border: "none",
    },

    rightPanel: {
        flex: 1,
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "right",

    },

    rightBg: {
        position: "absolute",
        width: "100%",
        height: "100%",
        objectFit: "cover",
        zIndex: 0,
    },

    formCard: {
        position: "relative",
        zIndex: 2,
        backgroundColor: "white",
        borderRadius: "16px",
        padding: "36px 40px",
        width: "90%",
        maxWidth: "550px",
        boxShadow: "0 8px 40px rgba(0,0,0,0.18)",
        display: "flex",
        flexDirection: "column",
        // alignItems: "center",
        marginRight: "48px"
    },

    logoRow: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: "10px"
    },
    sbiLogo: {

        height: "52px"
    },

    formTitle: {
        fontSize: "22px",
        fontWeight: "700",
        marginBottom: "20px",
        textAlign: "center",
    },

    fieldGroup: {
        width: "100%",
        marginBottom: "14px",
    },

    formRow: {
        display: "flex",
        gap: "12px",
    },

    label: {
        fontSize: "13px",
        fontWeight: "600",
        marginBottom: "4px",
        display: "block",
    },

    input: {
        width: "100%",
        padding: "10px 14px",
        border: "1.5px solid #b8cfe8",
        borderRadius: "6px",
        fontSize: "14px",
        outline: "none",
    },

    inlineError: {
        fontSize: "12px",
        color: "#b91c1c",
        marginTop: "4px",
    },

    errorMsg: {
        width: "100%",
        backgroundColor: "#fee2e2",
        color: "#991b1b",
        padding: "10px 14px",
        borderRadius: "6px",
        marginBottom: "10px",
        fontSize: "13px",
    },

    loginBtn: {
        width: "100%",
        padding: "12px",
        backgroundColor: "#ffd60a",
        border: "none",
        borderRadius: "8px",
        fontWeight: "700",
        cursor: "pointer",
        marginTop: "10px",
    },

    loginRow: {
        marginTop: "20px",
        textAlign: "center",
        fontSize: "14px"
    },

    loginLink: {
        color: "#4ab2e2",
        cursor: 'pointer',
        fontWeight: "600",
        marginLeft: "5px",
        textDecoration: "underline"
    },

    eyeIcon: {
        position: "absolute",
        right: "10px",
        top: "50%",
        transform: "translateY(-50%)",
        cursor: "pointer",
    },

    bottomImageWrapper: {
        position: "absolute",
        bottom: "0",
        left: "0",
        zIndex: 4,
        width: "100%",
    },

    bottomImage: {
        width: "100vw",
        height: "auto",
        display: "block",
    },

    developerStrip: {
        marginTop: "15px",
        padding: "8px",
        width: "100%",
        // backgroundColor: "#f2f2f2",
        textAlign: "center",
        fontSize: "12px",
        color: "#555",
        // borderTop: "1px solid #ddd",
        borderRadius: "10px 10px 10px 10px"
    },

    tag: {
        color: "#00B5EF",
        backgroundSize: "cover",
        // fontSize: "13px",
        fontSize: "30px",
        fontWeight: "600",
        letterSpacing: "0.5px",
        // marginBottom: "8px",
        textAlign: "center",
        marginTop: "10px"
    },

    tag1: {
        color: "#5c5c5c",
        backgroundSize: "cover",
        fontFamily: "Roboto",
        // fontSize: "13px",
        fontSize: "14px",
        fontWeight: "700",
        letterSpacing: "0.5px",
        marginBottom: "8px",
        textAlign: "center",
    },
};
