"use client";



import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function DepositAccountView() {
    const [region, setRegion] = useState("O");
    const [cif, setCif] = useState("");
    const [p_code, setProductCode] = useState("");
    const [seg_code, setSegmentCode] = useState("");
    const [no_acc, setNoAcc] = useState(1);
    const [response, setResponse] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [formErrors, setFormErrors] = useState({});
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    const handleSubmit = async (event) => {
        event.preventDefault();

        const errors = {};

        // ✅ CIF validation: exactly 11 digits
        if (!/^\d{11}$/.test(cif)) {
            errors.cif = "Please enter correct CIF";
        }

        // ✅ No. of Accounts validation
        if (!no_acc || Number(no_acc) < 1 || Number(no_acc) > 10) {
            errors.no_acc = "Number of accounts must be between 1 and 10";
        }

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        setLoading(true);
        setError(null);
        setResponse([]);
const url = `${BASE_URL}/create_ppf_account`;

        try {
            const res = await fetch(url, { credentials: "include", method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    region: region,
                    cif: cif,
                    p_code: p_code,
                    seg_code: seg_code,
                    no_acc: no_acc,
                }),
            });

            if (!res.ok) {
                throw new Error(
                    `API returned an error: ${res.status} ${res.statusText}`
                );
            }

            const data = await res.json();
            console.log("API Response Data:", data);
            setResponse(data);
        } catch (err) {
            console.error("Fetch error:", err);
            setError(err.message);
            setResponse([
                { res_data: JSON.stringify({ ERROR_DESCRIPTION: err.message }) },
            ]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <div style={styles.pageHeader}>
                <div>
                    <h1 style={styles.pageTitle}>Create PPF Account</h1>
                    <p style={styles.pageSubtitle}>Generate PPF Account</p>
                </div>
            </div>

            <div style={styles.formCard}>
                <form onSubmit={handleSubmit}>
                    <div style={styles.formGrid}>
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Region</label>
                            <select
                                value={region}
                                onChange={(e) => setRegion(e.target.value)}
                                style={styles.select}
                                required
                            >
                                <option value="X">X - UAT</option>
                                <option value="O">O - UAT</option>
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
                            <label style={styles.label}>CIF</label>
                            <input
                                type="text"
                                value={cif}
                                onChange={(e) => {
                                    const value = e.target.value;

                                    if (!/^\d*$/.test(value) || value.length > 11) {
                                        setFormErrors({
                                            ...formErrors,
                                            cif: "only 11 digit is applicable.",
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
                            <label style={styles.label}>Product Code</label>
                            <select
                                value={p_code}
                                onChange={(e) => setProductCode(e.target.value)}
                                style={styles.select}
                                required
                            >
                                <option value="">Select Product</option>
                                <option value="13111401">PPF-13111401</option>
                            </select>
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>Account Segment</label>
                            <select
                                value={seg_code}
                                onChange={(e) => setSegmentCode(e.target.value)}
                                style={styles.select}
                                required
                            >
                                <option value="">Select Segment</option>
                                <option value="5006">5006</option>

                            </select>
                        </div>

                        <div style={styles.formGroup}>
                            <label style={styles.label}>No. of Accounts</label>
                            <input
                                type="number"
                                min="1"
                                max="10"
                                value={no_acc}
                                onKeyDown={(e) => e.preventDefault()}
                                onChange={(e) => setNoAcc(e.target.value)}
                                style={styles.input}
                                required
                            />
                            {formErrors.no_acc && (
                                <div style={styles.fieldError}>
                                    {formErrors.no_acc}
                                </div>
                            )}
                        </div>
                    </div>

                    <button type="submit" style={styles.primaryButton} disabled={loading}>
                        {loading ? "Submitting..." : "Submit"}
                    </button>
                </form>
            </div>

            {(error || (response && response.length > 0)) && (
                <div style={styles.resultsCard}>
                    {error && <div style={styles.errorMsg}>{error}</div>}

                    {response && response.length > 0 && (
                        <>
                            <div style={styles.resultsList}>
                                {response.map((item, index) => {
                                    try {
                                        const parsedResData = JSON.parse(item.res_data);
                                        return (
                                            <div key={index} style={styles.resultItem}>
                                                <div style={styles.resultContent}>
                                                    <p><strong>RRN:</strong> {item.RRN}</p>
                                                    <p><strong>Customer Number:</strong> {parsedResData.CUSTOMER_NUMBER}</p>
                                                    <p><strong>Status:</strong> {parsedResData.STATUS}</p>
                                                    {parsedResData.ACCOUNT_NUMBER && <p><strong>Account Number:</strong> {parsedResData.ACCOUNT_NUMBER}</p>}
                                                    {parsedResData.ERROR_DESCRIPTION && <p style={styles.errorText}><strong>Error:</strong> {parsedResData.ERROR_DESCRIPTION}</p>}
                                                </div>
                                            </div>
                                        );
                                    } catch (e) {
                                        return (
                                            <div key={index} style={{ ...styles.resultItem, borderLeft: "3px solid #f44336" }}>
                                                <p style={styles.errorText}>Error parsing response for item with RRN {item.RRN}.</p>
                                                <pre>{item.res_data}</pre>
                                            </div>
                                        );
                                    }
                                })}
                            </div>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}

