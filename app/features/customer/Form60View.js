



"use client";
import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function Form60() {
    const [region, setRegion] = useState("O");
    const [cif, setCif] = useState("");
    const [response, setResponse] = useState(null);
    const [error, setError] = useState("");
    const [formErrors, setFormErrors] = useState({});

    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    const handleSubmit = async (event) => {
        event.preventDefault();

        const errors = {};

        // ✅ CIF validation: exactly 11 digits
        if (!/^\d{11}$/.test(cif)) {
            errors.cif = "Please enter correct CIF";
        }

        setFormErrors({});
        setError("");
        setResponse(null);

        if (!cif) {
            setError("Please enter CIF number");
            return;
        }

const url = `${BASE_URL}/form60`;

        try {
            const res = await fetch(url, { credentials: "include", method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    region: region,
                    cif: cif,
                }),
            });

            const data = await res.json();
            console.log(data);

            if (!res.ok) {
                throw new Error(data?.detail || "Something went wrong");
            }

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
                    <h1 style={styles.pageTitle}>FORM60</h1>
                    <p style={styles.pageSubtitle}>
                        Execute FORM60 request in selected region
                    </p>
                </div>
            </div>

            {/* Form Card */}
            <div style={styles.formCard}>
                <div style={styles.formGrid}>

                    {/* CIF Number */}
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
                                        // cif: "Please enter correct 11 digit CIF",
                                    });
                                    return;
                                }

                                setCif(value);
                                setFormErrors({ ...formErrors, cif: "" });
                            }}
                            style={styles.input}
                            placeholder="Enter CIF Number"
                            required
                        />
                        {formErrors.cif && (
                            <div style={styles.fieldError}>
                                {formErrors.cif}
                            </div>
                        )}
                    </div>

                    {/* Region Selection */}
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
                            <option value="c">C - Pre-Prod</option>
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
                    Run FORM60
                </button>
            </div>

            {/* Results Section */}
            {response && (
                <div style={styles.resultsCard}>
                    <div style={styles.resultsHeader}>
                        <h3 style={styles.resultsTitle}>FORM60 </h3>
                    </div>

                    <div style={styles.resultsList}>
                        <div style={styles.resultItem}>
                            <div style={styles.resultNumber}>1</div>
                            <div style={styles.resultContent}>

                                {/* <div>
                  <span style={styles.resultLabel}>Region:</span>
                  <span style={styles.resultValue}>
                    {response.region}
                  </span>
                </div> */}

                                {/* <div>
                  <span style={styles.resultLabel}>Sent Message:</span>
                  <span style={styles.resultValue}>
                    {response.sent_message}
                  </span>
                </div>
 
                <div>
                  <span style={styles.resultLabel}>Server Response:</span>
                  <span style={styles.resultValue}>
                    {response.server_response}
                  </span>
                </div> */}

                                {/* <div>
                  <span style={styles.resultLabel}>Extracted Value:</span>
                  <span style={styles.resultValue}>
                    {response.extracted_value || "N/A"}
                  </span>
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
            )}
        </div>
    );
}
