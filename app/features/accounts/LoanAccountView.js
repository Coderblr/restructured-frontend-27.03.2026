








"use client";

import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function LoanAccountView() {
    const [cif, setCif] = useState("");
    const [region, setRegion] = useState("");
    const [loan_type, setLoan_Type] = useState("");
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState("");
    const [error, setError] = useState("");
    const [formErrors, setFormErrors] = useState({});
    const [showOutput, setShowOutput] = useState(true);

    // Toggle-specific states
    const [isToggled, setIsToggled] = useState(false);
    const [toggleLoading, setToggleLoading] = useState(false);
    const [toggleResponse, setToggleResponse] = useState("");
    const [toggleError, setToggleError] = useState("");
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    // Handle Toggle Service
    const handleToggle = async () => {
        if (!region) {
            setToggleError("Please select a region first");
            return;
        }

        setToggleLoading(true);
        setToggleError("");
        setToggleResponse("");
const url = `${BASE_URL}/toggle`;

        try {
            const res = await fetch(url, { credentials: "include", method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    region: region,
                }),
            });

            const data = await res.json();
            console.log("Toggle API Response:", data);

            if (data.status === "SUCCESS") {
                setIsToggled(true);
                setToggleResponse(data.message);
            } else {
                setToggleError("Toggle activation failed");
            }

        } catch (err) {
            console.error("Toggle error:", err);
            setToggleError(err.message);
            setIsToggled(false);
        } finally {
            setToggleLoading(false);
        }
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const errors = {};

        // ✅ CIF validation: exactly 11 digits
        if (!/^\d{11}$/.test(cif)) {
            errors.cif = "Please enter correct CIF";
        }

        // Check if toggle is activated
        if (!isToggled) {
            setError("Please activate the toggle first before creating a loan account");
            return;
        }

        setLoading(true);
        setError(null);
        setResponse("");
const url = `${BASE_URL}/loan_account_creation`;

        try {
            const res = await fetch(url, { credentials: "include", method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    region: region,
                    loan_type: loan_type,
                    cif: cif,
                }),
            });

            const data = await res.json();
            console.log("API Response Data:", data);

            setResponse(data);
            setStatus(data.status);

        } catch (err) {
            console.error("Fetch error:", err);
            setError(err.message);
            setResponse({
                error: true,
                message: err.message
            });
        } finally {
            setLoading(false);
        }
    };

    // const handleManualReset = () => {
    //     setLoan_Type("");
    //     setCif("");
    //     setRegion("");
    //     setResponse("");
    //     setError("");
    //     setIsToggled(false);
    //     setToggleResponse("");
    //     setToggleError("");
    // };

    const toggleStyle = {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '12px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        marginBottom: '20px',
    };

    const toggleButtonStyle = {
        position: 'relative',
        width: '50px',
        height: '26px',
        backgroundColor: isToggled ? '#4CAF50' : '#ccc',
        borderRadius: '13px',
        cursor: 'pointer',
        transition: 'background-color 0.3s',
        border: 'none',
        padding: 0,
    };

    const toggleSliderStyle = {
        position: 'absolute',
        top: '3px',
        left: isToggled ? '26px' : '3px',
        width: '20px',
        height: '20px',
        backgroundColor: 'white',
        borderRadius: '50%',
        transition: 'left 0.3s',
    };

    // const resetButtonStyle = {
    //     ...styles.primaryButton,
    //     backgroundColor: '#6c757d',
    //     marginLeft: '10px',
    // };

    const activateButtonStyle = {
        ...styles.primaryButton,
        backgroundColor: isToggled ? '#28a745' : '#007bff',
        cursor: toggleLoading || !region ? 'not-allowed' : 'pointer',
        opacity: toggleLoading || !region ? 0.6 : 1,
    };

    return (
        <div>
            <div style={styles.pageHeader}>
                <div>
                    <h1 style={styles.pageTitle}>Create Loan Account</h1>
                    <p style={styles.pageSubtitle}>Generate loan accounts for testing</p>
                </div>
            </div>

            <div style={styles.formCard}>
                <form onSubmit={handleSubmit}>
                    <div style={styles.formGrid}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Region</label>
                            <select
                                value={region}
                                onChange={(e) => {
                                    setRegion(e.target.value);
                                    setIsToggled(false); // Reset toggle when region changes
                                    setToggleResponse("");
                                    setToggleError("");
                                }}
                                style={styles.select}
                                required
                            >
                                <option value="">Select Region</option>
                                <option value="o">O - UAT</option>
                                <option value="x">X - UAT</option>
                                <option value="y">Y - UAT</option>
                                <option value="z">Z - UAT</option>
                                <option value="k">K - Pre-Prod</option>
                                <option value="j">J - Pre-Prod</option>
                                <option value="r1">R1 - Pre-Prod</option>
                                <option value="y2">Y2 - Pre-Prod</option>
                                <option value="l">L - Pre-Prod</option>
                                <option value="c">C - Pre-Prod</option>
                            </select>
                        </div>
                    </div>

                    {/* Toggle Section */}
                    <div style={{
                        ...toggleStyle,
                        border: isToggled ? '2px solid #28a745' : '2px solid #dee2e6',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: 1 }}>
                            <button
                                type="button"
                                onClick={handleToggle}
                                style={toggleButtonStyle}
                                disabled={toggleLoading || !region}
                            >
                                <div style={toggleSliderStyle}></div>
                            </button>
                            <span style={{ fontWeight: '500' }}>
                                Toggle Status:
                            </span>
                            <span style={{
                                color: isToggled ? '#28a745' : '#dc3545',
                                fontWeight: 'bold'
                            }}>
                                {isToggled ? 'ACTIVATED' : 'INACTIVE'}
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={handleToggle}
                            style={activateButtonStyle}
                            disabled={toggleLoading || !region}
                        >
                            {toggleLoading ? "Activating..." : isToggled ? "✓ Activated" : "Activate Toggle"}
                        </button>
                    </div>

                    {/* Toggle Response/Error Messages */}
                    {toggleResponse && (
                        <div style={{
                            padding: '12px',
                            backgroundColor: '#d4edda',
                            color: '#155724',
                            borderRadius: '8px',
                            marginBottom: '20px',
                            border: '1px solid #c3e6cb'
                        }}>
                            ✓ {toggleResponse}
                        </div>
                    )}

                    {toggleError && (
                        <div style={{
                            padding: '12px',
                            backgroundColor: '#f8d7da',
                            color: '#721c24',
                            borderRadius: '8px',
                            marginBottom: '20px',
                            border: '1px solid #f5c6cb'
                        }}>
                            ✗ {toggleError}
                        </div>
                    )}

                    {/* Loan Account Creation Form - Only enabled after toggle */}
                    <div style={{
                        opacity: isToggled ? 1 : 0.5,
                        pointerEvents: isToggled ? 'auto' : 'none',
                        transition: 'opacity 0.3s'
                    }}>
                        <div style={styles.formGrid}>
                            {/* <div style={styles.formGroup}>
                                <label style={styles.label}>CIF Number</label>
                                <input
                                    type="text"
                                    value={cif}
                                    onChange={(e) => setCif(e.target.value)}
                                    style={styles.input}
                                    required
                                    placeholder="Enter CIF number"
                                />
                            </div> */}

                            <div style={styles.formGroup}>
                                <label style={styles.label}>CIF Number</label>
                                <input
                                    type="text"
                                    value={cif}
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        if (!/^\d*$/.test(value) || value.length > 11) {
                                            setFormErrors({
                                                ...formErrors,
                                                cif: "Please enter correct 11 digit CIF",
                                            });
                                            return;
                                        }

                                        setCif(value);
                                        setFormErrors({ ...formErrors, cif: "" });
                                    }}
                                    style={styles.input}
                                    required
                                />
                                {formErrors.cif && (
                                    <div style={styles.fieldError}>
                                        {formErrors.cif}
                                    </div>
                                )}
                            </div>

                            <div style={styles.formGroup}>
                                <label style={styles.label}>Loan Type</label>
                                <select
                                    value={loan_type}
                                    onChange={(e) => setLoan_Type(e.target.value)}
                                    style={styles.select}
                                    required
                                >
                                    <option value="">Select Loan Type</option>
                                    <option value="home">Home Loan</option>
                                    <option value="education">Education Loan</option>
                                    <option value="vehicle">Vehicle Loan</option>
                                    <option value="agri">Agriculture Loan</option>
                                </select>
                            </div>
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                type="submit"
                                style={{
                                    ...styles.primaryButton,
                                    cursor: loading || !isToggled ? 'not-allowed' : 'pointer',
                                    opacity: loading || !isToggled ? 0.6 : 1,
                                }}
                                disabled={loading || !isToggled}
                            >
                                {loading ? "Creating..." : "Create Loan Account"}
                            </button>
                            {/* <button
                                type="button"
                                onClick={handleManualReset}
                                style={resetButtonStyle}
                            >
                                Reset All
                            </button> */}
                        </div>
                    </div>
                </form>
            </div>

            {/* Error Display */}
            {error && (
                <div style={{
                    ...styles.resultsCard,
                    backgroundColor: '#f8d7da',
                    color: '#721c24',
                    border: '1px solid #f5c6cb'
                }}>
                    <p><strong>Error:</strong> {error}</p>
                </div>
            )}

            {/* Success Response Display */}
            {showOutput && response && response.status === "SUCCESS" && (
                <div style={{
                    ...styles.resultsCard,
                    backgroundColor: '#d4edda',
                    border: '1px solid #c3e6cb'
                }}>
                    {/* <h3 style={{ color: '#155724', marginTop: 0 }}>✓ Loan Account Created Successfully</h3> */}
                    {/* <p><strong>Status:</strong> {response.status}</p> */}
                    <p><strong>Region:</strong> {response.region}</p>
                    {/* <p><strong>Loan Type:</strong> {response.loan_type}</p> */}
                    {/* <p><strong>CIF:</strong> {response.cif}</p> */}
                    <p><strong>Loan  Account Number:</strong> <span style={{ fontSize: '1.2em', color: '#155724', fontWeight: 'bold' }}>{response.loan_account}</span></p>
                    {/* <div style={{ marginTop: "10px" }}>
                        {response.parsed &&
                            Object.entries(response.parsed).map(([key, value]) => (
                                <div key={key} style={{ marginBottom: "6px" }}>
                                    <b> {key}:</b> {String(value)}
                                </div>
                            ))
                        }
                    </div> */}
                </div>
            )}

            { }
            {showOutput && response && response.status === "FAILED" && (
                <div style={{
                    ...styles.resultsCard,
                    backgroundColor: '#f8d7da',
                    border: '1px solid #f5c6cb'
                }}>
                    {/* <h3 style={{ color: '#721c24', marginTop: 0 }}>✗ Loan Account Creation Failed</h3> */}
                    {/* <p><strong>Status:</strong> {response.status}</p> */}
                    {/* <p><strong>Region:</strong> {response.region}</p> */}
                    {/* <p><strong>Loan Type:</strong> {response.loan_type}</p> */}
                    {/* <p><strong>CIF:</strong> {response.cif}</p> */}
                    <p><strong>Error Message:</strong> {response.error_message}</p>
                </div>
            )}
            <details style={{ cursor: "pointer" }}>
                <summary style={{
                    fontWeight: "600",
                    color: "#374151",
                    marginBottom: "10px",
                    padding: "10px",
                    background: "#f9fafb",
                    borderRadius: "6px"
                }}>
                    View Full Response Data
                </summary>
                <div style={{
                    background: "#1f2937",
                    padding: "16px",
                    borderRadius: "6px",
                    marginTop: "10px",
                    overflow: "auto"
                }}>
                    <pre style={{
                        margin: 0,
                        fontSize: "12px",
                        color: "#10b981",
                        fontFamily: "monospace"
                    }}>
                        {JSON.stringify(response, null, 2)}
                    </pre>
                </div>
            </details>
        </div>
    );
}
