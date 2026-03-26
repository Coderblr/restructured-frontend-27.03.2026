
import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function AmendView() {
    const [cif, setCif] = useState('');
    const [region, setRegion] = useState('');

    const [flag_mobile, setFlagMobile] = useState('');
    const [amend_mobile, setAmendMobile] = useState('');
    const [pan_no, setPan] = useState('');
    const [lastname, setLastName] = useState('');

    const [flagResponse, setFlagResponse] = useState(null);
    const [amendResponse, setAmendResponse] = useState(null);

    const [error, setError] = useState('');
    const [loadingFlag, setLoadingFlag] = useState(false);
    const [loadingAmend, setLoadingAmend] = useState(false);

    const [formErrors, setFormErrors] = useState({});
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const handleCifAmendFlag = async (e) => {
        e.preventDefault();

        const errors = {};

        // ✅ CIF validation: exactly 11 digits
        if (!/^\d{11}$/.test(cif)) {
            errors.cif = "Please enter correct CIF";
        }

        // // PAN format check
        // if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(pan_no)) {
        //     errors.pan = "Invalid PAN format";
        // }

        // // 4th character must be P
        // if (pan_no && pan_no[3] !== "P") {
        //     errors.pan = "4th character of PAN must be 'P'";
        // }

        // // 5th character must match last name initial
        // if (lastname && pan_no && pan_no[4] !== lastname[0].toUpperCase()) {
        //     errors.pan = "PAN 5th character must match last name initial";
        // }

        // ❌ STOP SUBMIT IF ERROR EXISTS
        if (Object.keys(errors).length > 0) {
            setError(errors.pan);   // show error on UI
            return;                // ⛔ STOP HERE
        }

        setLoadingFlag(true);
        setError('');
        setFlagResponse(null);

        try {
            const res = await fetch(`${BASE_URL}/cif_amend_flag`, { credentials: "include", method: "POST", headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    cif,
                    mobile: flag_mobile,
                    server: region,
                }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.detail || 'CIF Amend Flag failed');
            }

            //setFlagResponse(await res.json());
            const data = await res.json();
            console.log(data);
            setFlagResponse(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoadingFlag(false);
        }
    }

    const handleAmendCifAccount = async (e) => {
        e.preventDefault();


        setLoadingAmend(true);
        setError('');
        setAmendResponse(null);

        try {
            const res = await fetch(`${BASE_URL}/amend_cif_account`, { credentials: "include", method: "POST", headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    cif,
                    region,
                    pan_no,
                    mobile_no: amend_mobile,
                }),
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.detail || 'Amend CIF Account failed');
            }

            //setAmendResponse(await res.json());
            const data = await res.json();
            console.log(data);
            //console.log("API Response:", amendResponse);
            setAmendResponse(data);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoadingAmend(false);
        }
    }

    return (
        <div>
            {/* ===== HEADER ===== */}
            <div style={styles.pageHeader}>
                <div>
                    <h1 style={styles.pageTitle}>Create Amendment</h1>
                    <p style={styles.pageSubtitle}>Amend to existing cif</p>
                </div>
            </div>

            {/* ================= CIF AMEND FLAG BLOCK ================= */}
            <div style={{ marginBottom: "32px" }}>
                <div style={styles.formCard}>
                    <h3 style={styles.resultsTitle}>Verify Mobile Number</h3>

                    <form onSubmit={handleCifAmendFlag}>
                        <div style={styles.formGrid}>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>CIF</label>
                                {/* <input
                                    value={cif}
                                    onChange={(e) => setCif(e.target.value)}
                                    style={styles.input}
                                    required
                                /> */}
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
                                <label style={styles.label}>Region</label>
                                <select
                                    value={region}
                                    onChange={(e) => setRegion(e.target.value)}
                                    style={styles.select}
                                    required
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
                                <label style={styles.label}>Mobile Number</label>
                                {/* <input
                                    value={flag_mobile}
                                    onChange={(e) => setFlagMobile(e.target.value)}
                                    style={styles.input}
                                    required
                                /> */}
                                <input
                                    type="text"
                                    value={flag_mobile}
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        // ❌ If non-numeric entered
                                        if (!/^\d*$/.test(value)) {
                                            alert("Only numbers are allowed in Mobile Number");
                                            return;
                                        }

                                        // ❌ More than 10 digits
                                        if (value.length > 10) return;

                                        setFlagMobile(value);
                                    }}
                                    style={styles.input}
                                    maxLength={10}
                                    required
                                />

                                {flag_mobile.length > 0 && flag_mobile.length < 10 && (
                                    <div style={styles.fieldError}>
                                        Mobile number must be 10 digits
                                    </div>
                                )}
                            </div>
                        </div>

                        <button style={styles.primaryButton} disabled={loadingFlag}>
                            {loadingFlag ? 'Submitting...' : 'Submit'}
                        </button>
                    </form>
                </div>

                {flagResponse && (
                    <div style={{ ...styles.resultsCard, marginTop: "16px" }}>
                        <h3 style={styles.resultsTitle}>Mobile Number Verified</h3>
                        <p><strong>Remarks:</strong> {flagResponse.extracted || "N/A"}</p>

                    </div>
                )}
            </div>

            {/* ================= AMEND CIF ACCOUNT BLOCK ================= */}
            <div>
                <div style={styles.formCard}>
                    <h3 style={styles.resultsTitle}>Amend CIF Account</h3>

                    <form onSubmit={handleAmendCifAccount}>
                        <div style={styles.formGrid}>
                            <div style={styles.formGroup}>
                                <label style={styles.label}>CIF</label>
                                {/* <input
                                    value={cif}
                                    onChange={(e) => setCif(e.target.value)}
                                    style={styles.input}
                                    required
                                /> */}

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
                                <label style={styles.label}>Region</label>
                                <select
                                    value={region}
                                    onChange={(e) => setRegion(e.target.value)}
                                    style={styles.select}
                                    required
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
                                <label style={styles.label}>PAN Number</label>
                                {/* <input
                                    value={pan_no}
                                    onChange={(e) => setPan(e.target.value)}
                                    style={styles.input}
                                    required
                                /> */}

                                <input
                                    type="text"
                                    value={pan_no}
                                    onChange={(e) => {
                                        let value = e.target.value.toUpperCase();

                                        // ❌ Length > 10 not allowed
                                        if (value.length > 10) return;

                                        // ❌ First 5 must be alphabets
                                        if (value.length <= 5 && !/^[A-Z]*$/.test(value)) {
                                            alert("First 5 characters must be alphabets");
                                            return;
                                        }

                                        // ❌ Next 4 must be digits
                                        if (value.length > 5 && value.length <= 9) {
                                            if (!/^[A-Z]{5}\d*$/.test(value)) {
                                                alert("Characters 6 to 9 must be digits");
                                                return;
                                            }
                                        }

                                        // ❌ Last must be alphabet
                                        if (value.length === 10 && !/^[A-Z]{5}\d{4}[A-Z]$/.test(value)) {
                                            alert("Last character must be an alphabet");
                                            return;
                                        }

                                        // ❌ 4th character must be P
                                        if (value.length >= 4 && value[3] !== "P") {
                                            alert("4th character must be 'P'");
                                            return;
                                        }

                                        // ❌ 5th character must match last name initial
                                        // if (value.length >= 5 && lastname) {
                                        //     const lastInitial = lastname[0]?.toUpperCase();
                                        //     if (value[4] !== lastInitial) {
                                        //         alert(
                                        //             `5th character must be '${lastInitial}' (Last Name Initial)`
                                        //         );
                                        //         return;
                                        //     }
                                        // }

                                        setPan(value);
                                    }}
                                    style={styles.input}
                                    maxLength={10}
                                    required
                                />

                                {pan_no.length > 0 && pan_no.length < 10 && (
                                    <div style={styles.fieldError}>
                                        PAN must be exactly 10 characters
                                    </div>
                                )}
                            </div>

                            <div style={styles.formGroup}>
                                <label style={styles.label}>Mobile Number</label>
                                {/* <input
                                    value={amend_mobile}
                                    onChange={(e) => setAmendMobile(e.target.value)}
                                    style={styles.input}
                                    required
                                /> */}

                                <input
                                    type="text"
                                    value={amend_mobile}
                                    onChange={(e) => {
                                        const value = e.target.value;

                                        // ❌ If non-numeric entered
                                        if (!/^\d*$/.test(value)) {
                                            alert("Only numbers are allowed in Mobile Number");
                                            return;
                                        }

                                        // ❌ More than 10 digits
                                        if (value.length > 10) return;

                                        setAmendMobile(value);
                                    }}
                                    style={styles.input}
                                    maxLength={10}
                                    required
                                />

                                {amend_mobile.length > 0 && amend_mobile.length < 10 && (
                                    <div style={styles.fieldError}>
                                        Mobile number must be 10 digits
                                    </div>
                                )}
                            </div>
                        </div>

                        <button style={styles.primaryButton} disabled={loadingAmend}>
                            {loadingAmend ? 'Submitting...' : 'Submit'}
                        </button>
                    </form>
                </div>


                {Array.isArray(amendResponse) && amendResponse.length > 0 && (
                    <div style={{ ...styles.resultsCard, marginTop: "16px" }}>
                        <h3 style={styles.resultsTitle}>Amend CIF Result</h3>

                        <div style={styles.resultsList}>
                            {amendResponse.map((item, i) => {
                                let parsed = null;

                                if (item?.res_data) {
                                    try {
                                        parsed = JSON.parse(item.res_data);
                                    } catch {
                                        parsed = null;
                                    }
                                }

                                return (
                                    <div key={i} style={styles.resultItem}>

                                        {parsed ? (
                                            <>
                                                {parsed.CUSTOMER_AMEND && (
                                                    <p><strong>JOURNAL NUMBER:</strong> {parsed.CUSTOMER_AMEND}</p>
                                                )}

                                                {/* {parsed.ERROR_DESCRIPTION && (
                                                    <p style={styles.errorText}>
                                                        <strong>Error:</strong> {parsed.ERROR_DESCRIPTION}
                                                    </p>
                                                )} */}
                                            </>
                                        ) : (
                                            <p style={styles.errorText}>
                                                {item.res_data || "Invalid response format"}
                                            </p>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            {error && <div style={styles.errorMsg}>{error}</div>}
        </div>
    );
}
