









"use client";

import { useState } from "react";
import { styles } from "../../styles/AppStyles";
import { tellerService } from "../../services/tellerService";

const BOG_OPTIONS = ["A", "B", "C"];
const isOnlyDigits = (value) => /^\d*$/.test(value);

export default function TellerResetView() {
    const [region, setRegion] = useState("O");
    const [selectedBog, setSelectedBog] = useState("A");
    const [tellerNo, setTellerNo] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");



    const handleSubmit = async () => {
        // 1. Validation
        // if (!/^\d{7}$/.test(tellerNo)) {
        //   setError("Teller Number must be exactly 7 digits");
        //   return;
        // }
        if (!region) {
            setError("Please select a Region");
            return;
        }



        setLoading(true);
        setError("");
        setResult(null);

        try {
            // 2. Single API Request (No Loop/Retry)
            const data = await tellerService.reset({
                server: region,
                bog: selectedBog,
                teller_no: tellerNo,
            });
            console.log(data);

            // 3. Update result based on backend 'extracted' field
            setResult({
                status: "OK",
                bog: data.bog,
                extracted: data.extracted || "O.K.",
            });

        } catch (err) {
            setError(err.message);
            setResult({
                status: "FAILED",
                bog: selectedBog,
                extracted: "ERROR"
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div style={styles.pageHeader}>
                <h1 style={styles.pageTitle}>Teller Reset</h1>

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
                                if (isOnlyDigits(val) && val.length <= 7) {
                                    setTellerNo(val);
                                }
                            }}
                        />
                    </div>
                </div>

                {/* BOG BUTTONS */}
                <div style={{ display: "flex", gap: "16px", marginTop: "20px" }}>
                    {BOG_OPTIONS.map((bog) => (
                        <button
                            key={bog}
                            type="button"
                            disabled={loading}
                            onClick={() => setSelectedBog(bog)}
                            style={{
                                padding: "10px 20px",
                                borderRadius: "6px",
                                fontWeight: 600,
                                cursor: "pointer",
                                border: selectedBog === bog ? "2px solid #1976d2" : "1px solid #ccc",
                                backgroundColor: selectedBog === bog ? "#1976d2" : "#f5f5f5",
                                color: selectedBog === bog ? "#fff" : "#333",
                            }}
                        >
                            BOG {bog}
                        </button>
                    ))}
                </div>

                <div style={{ marginTop: "24px" }}>
                    <button
                        onClick={handleSubmit}
                        style={styles.primaryButton}
                        disabled={loading}
                    >
                        {loading ? "Processing..." : `Reset Teller on BOG ${selectedBog}`}
                    </button>
                </div>

                {error && <div style={{ ...styles.errorMsg, marginTop: "16px" }}>{error}</div>}

            </div>
            {result && (
                <div style={styles.resultsCard}>
                    {/* <h3 style={styles.resultsTitle}>
            {result.status === "OK" ? "Teller Reset Successful" : "Teller Reset Failed"}
            </h3> */}
                    <div style={styles.resultItem}>
                        <p><strong>Status:</strong> {result.extracted}</p>
                        <p><strong>BOG:</strong> {result.bog}</p>
                    </div>
                </div>
            )}
        </div>
    );
}
