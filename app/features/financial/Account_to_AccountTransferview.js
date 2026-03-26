




"use client";
import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function AccountToAccountTransfer() {
    const [server, setServer] = useState("O");
    const [fromAcc, setFromAcc] = useState("");
    const [toAcc, setToAcc] = useState("");
    const [amount, setAmount] = useState("");
    const [response, setResponse] = useState(null);
    const [error, setError] = useState("");

    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    // ✅ Validation Function
    const validateAccounts = () => {
        const accountRegex = /^\d{11}$/;

        if (!accountRegex.test(fromAcc)) {
            return "From Account must be exactly 11 digits";
        }

        if (!accountRegex.test(toAcc)) {
            return "To Account must be exactly 11 digits";
        }

        if (fromAcc === toAcc) {
            return "From and To Account cannot be the same";
        }

        return null;
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setResponse(null);

        if (!fromAcc || !toAcc || !amount) {
            setError("Please fill all fields");
            return;
        }

        // ✅ Run strict validation
        const validationError = validateAccounts();
        if (validationError) {
            setError(validationError);
            return;
        }

const url = `${BASE_URL}/acctoacctransfer`;

        try {
            const res = await fetch(url, { credentials: "include", method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    server: server,
                    from_acc: fromAcc,
                    to_acc: toAcc,
                    amt: amount,
                }),
            });

            const data = await res.json();
            console.log(data);

            // if (!res.ok) {
            //   throw new Error(data?.detail || "Something went wrong");
            // }

            setResponse(data);
        } catch (err) {
            console.error("Error:", err);
            setError(err.message);
        }
    };

    return (
        <div>
            <div style={styles.pageHeader}>
                <div>
                    <h1 style={styles.pageTitle}>Account to Account Transfer</h1>
                    <p style={styles.pageSubtitle}>
                        Perform internal account transfer in selected environment
                    </p>
                </div>
            </div>

            <div style={styles.formCard}>
                <div style={styles.formGrid}>

                    {/* From Account */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>From Account</label>
                        <input
                            type="text"
                            maxLength={11}
                            value={fromAcc}
                            onChange={(e) =>
                                setFromAcc(e.target.value.replace(/\D/g, ""))
                            }
                            style={styles.input}
                            placeholder="Enter 11-digit Account"
                        />
                    </div>

                    {/* To Account */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>To Account</label>
                        <input
                            type="text"
                            maxLength={11}
                            value={toAcc}
                            onChange={(e) =>
                                setToAcc(e.target.value.replace(/\D/g, ""))
                            }
                            style={styles.input}
                            placeholder="Enter 11-digit Account"
                        />
                    </div>

                    {/* Amount */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Amount</label>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            style={styles.input}
                            placeholder="Enter Amount"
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
                            <option value="">Select Region</option>
                            <option value="O">O - UAT</option>
                            <option value="X">X - UAT</option>
                            <option value="Y">Y - UAT</option>
                            <option value="Z">Z - UAT</option>
                            <option value="K">K - Pre-Prod</option>
                            <option value="J">J - Pre-Prod</option>
                            <option value="R1">R1 - Pre-Prod</option>
                            <option value="Y2">Y2 - Pre-Prod</option>
                            <option value="L">L - Pre-Prod</option>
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
                    Transfer Amount
                </button>
            </div>

            {response && (
                <div style={styles.resultsCard}>
                    <div style={styles.resultsHeader}>
                        <h3 style={styles.resultsTitle}>Transfer Result</h3>
                    </div>

                    <div style={styles.resultsList}>
                        <div style={styles.resultItem}>
                            <div style={styles.resultNumber}>1</div>
                            <div style={styles.resultContent}>
                                <div>
                                    <span style={styles.resultLabel}>Region:</span>
                                    <span style={styles.resultValue}>
                                        {response.region}
                                    </span>
                                </div>

                                <div>
                                    <span style={styles.resultLabel}>From Account:</span>
                                    <span style={styles.resultValue}>
                                        {response.from_acc}
                                    </span>
                                </div>

                                <div>
                                    <span style={styles.resultLabel}>To Account:</span>
                                    <span style={styles.resultValue}>
                                        {response.to_acc}
                                    </span>
                                </div>

                                <div>
                                    <span style={styles.resultLabel}>Amount:</span>
                                    <span style={styles.resultValue}>
                                        {response.amount}
                                    </span>
                                </div>

                                <div>
                                    <span style={styles.resultLabel}>Server Response:</span>
                                    <span style={styles.resultValue}>
                                        {response.server_response}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

