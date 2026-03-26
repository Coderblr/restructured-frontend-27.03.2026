
"use client";

import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function CustomerEnquiry() {
    const [cif, setCif] = useState("");
    const [server, setServer] = useState("O");
    const [response, setResponse] = useState(null);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setResponse(null);

        if (cif.length !== 11) {
            setError("CIF must be exactly 11 digits");
            return;
        }

        setLoading(true);

        try {
            const res = await fetch(`${BASE_URL}/cif_enq`, { credentials: "include", method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    cif: cif.toString(),
                    server: server.toString(),
                }),
            });

            const data = await res.json();
            console.log("Customer Enquiry Response:", data);

            if (!res.ok) {
                setError(
                    data?.detail
                        ? typeof data.detail === "string"
                            ? data.detail
                            : JSON.stringify(data.detail)
                        : "Something went wrong"
                );
                return;
            }

            setResponse(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            {/* Header */}
            <div style={styles.pageHeader}>
                <div>
                    <h1 style={styles.pageTitle}>Customer Enquiry</h1>
                    <p style={styles.pageSubtitle}>
                        Fetch customer details from selected environment
                    </p>
                </div>
            </div>

            {/* Form */}
            <div style={styles.formCard}>
                <div style={styles.formGrid}>

                    {/* CIF */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>CIF Number</label>
                        <input
                            type="text"
                            value={cif}
                            onChange={(e) => {
                                const digits = e.target.value.replace(/\D/g, "");
                                if (digits.length <= 11) {
                                    setCif(digits);
                                }
                            }}
                            style={styles.input}
                            placeholder="Enter 11-digit CIF"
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

                {error && <div style={styles.errorMsg}>{error}</div>}

                <button onClick={handleSubmit} style={styles.primaryButton}>
                    {loading ? "Fetching..." : "Fetch Customer Details"}
                </button>
            </div>

            {/* Results */}
            {response && (
                <div style={styles.resultsCard}>
                    <div style={styles.resultsHeader}>
                        <h3 style={styles.resultsTitle}>Customer Enquiry Result</h3>
                    </div>

                    <div style={styles.resultsList}>
                        <div style={styles.resultItem}>
                            <div style={styles.resultNumber}>1</div>
                            <div style={styles.resultContent}>

                                {/* <div>
                                    <span style={styles.resultLabel}>Server:</span>
                                    <span style={styles.resultValue}>{response.server}</span>
                                </div> */}

                                <div>
                                    <span style={styles.resultLabel}>Customer Name:</span>
                                    <span style={styles.resultValue}>
                                        {response.name}
                                    </span>
                                </div>

                                <div>
                                    <span style={styles.resultLabel}>Customer Type:</span>
                                    <span style={styles.resultValue}>
                                        {response.customer_type}
                                    </span>
                                </div>

                                <div>
                                    <span style={styles.resultLabel}>Address:</span>
                                    <span style={styles.resultValue}>
                                        {response.address + response.address2 + response.address3}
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
