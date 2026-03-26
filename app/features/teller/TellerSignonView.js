
"use client";

import { useState } from "react";
import { styles } from "../../styles/AppStyles";
import { tellerService } from "../../services/tellerService";

const BOG_OPTIONS = ["A", "B", "C"];
const isOnlyDigits = (value) => /^\d*$/.test(value);

export default function TellerSignOnView() {
    const [region, setRegion] = useState("O");
    const [selectedBog, setSelectedBog] = useState("A");
    const [tellerNo, setTellerNo] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");



    const handleSubmit = async () => {
        // 1. Validation
        if (!/^\d{7}$/.test(tellerNo)) {
            setError("Teller Number must be exactly 7 digits");
            return;
        }



        setLoading(true);
        setError("");
        setResult(null);

        try {
            // 2. Single API Call (No Auto-Retry)
            const data = await tellerService.signOn({
                server: region,
                bog: selectedBog,
                teller_no: tellerNo,
            });
            console.log(data);

            // 3. Handle Success (Backend slices 139:144)
            const isSuccess = data.extracted && data.extracted.includes("O.K.");

            setResult({
                status: isSuccess ? "OK" : "FAILED",
                bog: data.bog,
                extracted: data.extracted,
                server_response: data.server_response
            });

        } catch (err) {
            setError(err.message);
            setResult({
                status: "FAILED",
                bog: selectedBog,
                extracted: "CONNECTION ERROR",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div style={styles.pageHeader}>
                <h1 style={styles.pageTitle}>Teller Sign On</h1>
            </div>

            <div style={styles.formCard}>
                <div style={styles.formGrid}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Region</label>
                        <select
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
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
                            <option value="C">C - Pre-Prod</option>
                        </select>
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Teller Number</label>
                        <input
                            style={styles.input}
                            placeholder="7 digits"
                            value={tellerNo}
                            onChange={(e) => {
                                const val = e.target.value;
                                if (isOnlyDigits(val) && val.length <= 7) setTellerNo(val);
                            }}
                        />
                    </div>
                </div>

                {/* BOG Selection */}
                <div style={{ marginTop: "20px" }}>
                    <label style={styles.label}>Select BOG</label>
                    <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                        {BOG_OPTIONS.map((bog) => (
                            <button
                                key={bog}
                                onClick={() => setSelectedBog(bog)}
                                style={{
                                    padding: "8px 16px",
                                    cursor: "pointer",
                                    borderRadius: "4px",
                                    border: selectedBog === bog ? "2px solid #007bff" : "1px solid #ccc",
                                    backgroundColor: selectedBog === bog ? "#007bff" : "#fff",
                                    color: selectedBog === bog ? "#fff" : "#000",
                                }}
                            >
                                BOG {bog}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={handleSubmit}
                    style={{ ...styles.primaryButton, marginTop: "24px" }}
                    disabled={loading}
                >
                    {loading ? "Processing..." : `Sign On to BOG ${selectedBog}`}
                </button>

                {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
            </div>

            {result && (
                <div style={styles.resultsCard}>
                    {/* <h3 style={{ color: result.status === "OK" ? "green" : "red" }}>
                        {result.status === "OK" ? "Success" : "Failed"}
                    </h3> */}
                    <div style={styles.resultItem}>
                        <p><strong>BOG:</strong> {result.bog}</p>
                        <p><strong>Status :</strong> {result.extracted}</p>
                    </div>
                </div>
            )}
        </div>
    );
}

