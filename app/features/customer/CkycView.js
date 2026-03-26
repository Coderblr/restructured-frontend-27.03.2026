
import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function CkycView() {
    const [cif, setCif] = useState('');
    const [category, setCategory] = useState('');
    const [region, setRegion] = useState('');
    const [response, setResponse] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [formErrors, setFormErrors] = useState({});
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    async function handleSubmit(e) {
        e.preventDefault();

        const errors = {};

        // ✅ CIF validation: exactly 11 digits
        if (!/^\d{11}$/.test(cif)) {
            errors.cif = "Please enter correct CIF";
        }

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }

        setLoading(true);
        setError('');
        setResponse(null);
try {
            const res = await fetch(`${BASE_URL}/create_ckyc`, { credentials: "include", method: "POST", headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    cif,
                    category,
                    region,
                }),
            });

            if (!res.ok) {
                if (res.status === 401 || res.status === 403) {
setError('Session expired or unauthorized. Please log in again.');
                    // In a real app, we might want to redirect to login here,
                    // but we'll just show the error for now or need a callback.
                    window.location.reload(); // Simple way to force re-login check
                    return;
                }
                throw new Error(`API returned an error: ${res.status} ${res.statusText}`);
            }

            const data = await res.json();
            console.log("API Response Data:", data);
            setResponse(data);
        } catch (error) {
            console.error("Fetch error:", error);
            if (!error.message.includes('unauthorized')) {
                setResponse([{ res_data: JSON.stringify({ ERROR_DESCRIPTION: error.message }) }]);
            }
        } finally {
            setLoading(false);
        }

    };

    return (
        <div>
            <div style={styles.pageHeader}>
                <div>
                    <h1 style={styles.pageTitle}>Create CKYC</h1>
                    <p style={styles.pageSubtitle}>Create Central KYC Records</p>
                </div>
            </div>

            <div style={styles.formCard}>
                <form onSubmit={handleSubmit}>
                    <div style={styles.formGrid}>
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
                                            cif: "Please enter correct CIF",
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
                            <label style={styles.label}>Category</label>
                            <select value={category} onChange={(e) => setCategory(e.target.value)} style={styles.select}>
                                <option value="">Select Category</option>
                                <option value="B">B</option>
                            </select>
                        </div>


                        <div style={styles.formGroup}>
                            <label style={styles.label}>Region</label>
                            <select value={region} onChange={(e) => setRegion(e.target.value)} style={styles.select}>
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
                    </div>

                    {error && <div style={styles.errorMsg}>{error}</div>}

                    <button onClick={handleSubmit} style={styles.primaryButton} disabled={loading}>
                        {loading ? "Generating..." : "Submit"}
                    </button>
                </form>
            </div>

            {response && response.length > 0 && (
                <div style={styles.resultsCard}>
                    <h3 style={styles.resultsTitle}>API Result</h3>

                    <div style={styles.resultsList}>
                        {response.map((item, index) => {
                            try {
                                const parsedResData = JSON.parse(item.res_data);
                                return (
                                    <div key={index} style={styles.resultItem}>
                                        <div style={styles.resultNumber}>{index + 1}</div>
                                        <div style={styles.resultContent}>

                                            <p><strong>RRN:</strong> {item.RRN}</p>
                                            <span style={styles.resultValue}>
                                                {parsedResData.REMARKS && <p><strong>REMARKS:</strong> {parsedResData.REMARKS}</p>}
                                                {parsedResData.JOURNAL_NUMBER && <p><strong>JOURNAL NUMBER:</strong> {parsedResData.JOURNAL_NUMBER}</p>}
                                                {parsedResData.ERROR_DESCRIPTION && <p style={styles.errorText}><strong>Error:</strong> {parsedResData.ERROR_DESCRIPTION}</p>}

                                            </span>
                                        </div>
                                    </div>
                                );
                            } catch (e) {
                                return (
                                    <div key={index} style={{ ...styles.resultItem, borderLeft: "3px solid #f44336" }}>
                                        <span style={styles.errorText}>Error: {item.res_data}</span>
                                    </div>
                                );
                            }
                        })}
                    </div>
                </div>
            )}
        </div>
    )
}

