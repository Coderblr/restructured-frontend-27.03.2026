

"use client";
import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function AccountClosure() {
    const [accountNumber, setAccountNumber] = useState("");
    const [server, setServer] = useState("O");
    const [response, setResponse] = useState(null);
    const [error, setError] = useState("");
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;


    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setResponse(null);

        const accountRegex = /^\d{11}$/;

        if (!accountRegex.test(accountNumber)) {
            setError("Account number must be exactly 11 digits");
            return;
        }

const url = `${BASE_URL}/acc_close`; // Change if needed

        try {
            const res = await fetch(url, { credentials: "include", method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    acc: accountNumber,
                    server: server,
                }),
            });

            const data = await res.json();
            console.log(data);

            //   if (!res.ok) {
            //     throw new Error(data?.detail || "Something went wrong");
            //   }

            setResponse(data);
        } catch (err) {
            console.error("Error:", err);
            setError(err.message);
        }
    };

    return (
        <div>
            {/* Page Header */}
            <div style={styles.pageHeader}>
                <div>
                    <h1 style={styles.pageTitle}>Account Closure</h1>
                    <p style={styles.pageSubtitle}>
                        Close an existing account for testing environment
                    </p>
                </div>
            </div>

            {/* Form Card */}
            <div style={styles.formCard}>
                <div style={styles.formGrid}>

                    {/* Account Number */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Account Number</label>
                        <input
                            type="text"
                            value={accountNumber}
                            onChange={(e) => {
                                const onlyDigits = e.target.value.replace(/\D/g, "");
                                if (onlyDigits.length <= 11) {
                                    setAccountNumber(onlyDigits);
                                }
                            }}
                            style={styles.input}
                            placeholder="Enter Account Number"
                        />
                    </div>

                    {/* Server */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Server</label>
                        <select
                            value={server}
                            onChange={(e) => setServer(e.target.value)}
                            style={styles.select}
                        >
                            <option value="O">O - UAT</option>
                            <option value="X">X - UAT</option>
                            <option value="Y">Y - UAT</option>
                            <option value="Z">Z - UAT</option>
                            <option value="K">K - Pre-Prod</option>
                            <option value="J">J - Pre-Prod</option>
                            <option value="R1">R1 - Pre-Prod</option>
                            <option value="Y2">Y2 - Pre-Prod</option>
                            <option value="L">L - Pre-Prod</option>
                            <option value="C">C - Pre-Prod</option>
                        </select>
                    </div>
                </div>

                {error && (
                    <div style={styles.errorMsg}>
                        {error}
                    </div>
                )}

                <button
                    onClick={handleSubmit}
                    style={styles.primaryButton}
                >
                    Close Account
                </button>
            </div>

            {/* Results Section */}
            {response && (
                <div style={styles.resultsCard}>
                    <div style={styles.resultsHeader}>
                        <h3 style={styles.resultsTitle}>Account Closure Result</h3>
                    </div>

                    <div style={styles.resultsList}>
                        <div style={styles.resultItem}>
                            <div style={styles.resultNumber}>1</div>
                            <div style={styles.resultContent}>

                                {/* <div>
                                    <span style={styles.resultLabel}>Server:</span>
                                    <span style={styles.resultValue}>
                                        {response.server}
                                    </span>
                                </div> */}

                                {/* <div>
                                    <span style={styles.resultLabel}>Final Message:</span>
                                    <span style={styles.resultValue}>
                                        {response.final_message}
                                    </span>
                                </div> */}

                                <div>
                                    {/* <span style={styles.resultLabel}>Extracted Value:</span>
                                    <span style={styles.resultValue}>
                                        {response.extracted}
                                    </span> */}

                                    {/* <div style={{ marginTop: "10px" }}>
                                        {response.parsed &&
                                            Object.entries(response.parsed).map(([key, value]) => (
                                                <div key={key} style={{ marginBottom: "6px" }}>
                                                    <b> {key}:</b> {String(value)}
                                                </div>
                                            ))
                                        }
                                    </div> */}

                                    <div style={{ marginBottom: "12px" }}>

                                        <div style={{ marginTop: "10px" }}>
                                            {response.parsed &&
                                                Object.entries(response.parsed)
                                                    .filter(([key]) => key === "status" || key === "result" ||
                                                        key === "error_code" || key === "error_description"
                                                    )
                                                    .map(([key, value]) => (
                                                        <div key={key} style={{ marginBottom: "6px" }}>
                                                            <b> {key}:</b> {String(value)}
                                                        </div>
                                                    ))
                                            }
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

