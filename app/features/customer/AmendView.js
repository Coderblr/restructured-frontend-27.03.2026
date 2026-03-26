import { useState } from "react";
import { styles } from "../../styles/AppStyles";
import FormInput from "../../components/ui/FormInput";
import FormSelect from "../../components/ui/FormSelect";
import SubmitButton from "../../components/ui/SubmitButton";

const REGION_OPTIONS = [
    { value: "O", label: "O - UAT" },
    { value: "X", label: "X - UAT" },
    { value: "Y", label: "Y - UAT" },
    { value: "Z", label: "Z - UAT" },
    { value: "K", label: "K - Pre-Prod" },
    { value: "J", label: "J - Pre-Prod" },
    { value: "R1", label: "R1 - Pre-Prod" },
    { value: "Y2", label: "Y2 - Pre-Prod" },
    { value: "L", label: "L - Pre-Prod" },
    { value: "C", label: "C - Pre-Prod" }
];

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

        // CIF validation: exactly 11 digits
        if (!/^\d{11}$/.test(cif)) {
            errors.cif = "Please enter correct CIF";
        }

        if (Object.keys(errors).length > 0) {
            setError(errors.cif || "Validation Error");
            return;
        }

        setLoadingFlag(true);
        setError('');
        setFlagResponse(null);

        try {
            const res = await fetch(`${BASE_URL}/cif_amend_flag`, {
                credentials: "include", method: "POST", headers: {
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
            const res = await fetch(`${BASE_URL}/amend_cif_account`, {
                credentials: "include", method: "POST", headers: {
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

            const data = await res.json();
            console.log(data);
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
                            <div>
                                <FormInput
                                    label="CIF"
                                    value={cif}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (!/^\d*$/.test(value) || value.length > 11) {
                                            setFormErrors({ ...formErrors, cif: "Please enter correct CIF" });
                                            return;
                                        }
                                        setCif(value);
                                        setFormErrors({ ...formErrors, cif: "" });
                                    }}
                                    required
                                />
                                {formErrors.cif && <div style={styles.fieldError}>{formErrors.cif}</div>}
                            </div>

                            <FormSelect
                                label="Region"
                                value={region}
                                onChange={(e) => setRegion(e.target.value)}
                                options={REGION_OPTIONS}
                                defaultOption="Select Region"
                                required
                            />

                            <div>
                                <FormInput
                                    label="Mobile Number"
                                    value={flag_mobile}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (!/^\d*$/.test(value)) {
                                            alert("Only numbers are allowed in Mobile Number");
                                            return;
                                        }
                                        if (value.length > 10) return;
                                        setFlagMobile(value);
                                    }}
                                    required
                                />
                                {flag_mobile.length > 0 && flag_mobile.length < 10 && (
                                    <div style={styles.fieldError}>Mobile number must be 10 digits</div>
                                )}
                            </div>
                        </div>

                        <SubmitButton loading={loadingFlag} text="Submit" />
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
                            <div>
                                <FormInput
                                    label="CIF"
                                    value={cif}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (!/^\d*$/.test(value) || value.length > 11) {
                                            setFormErrors({ ...formErrors, cif: "Please enter correct CIF" });
                                            return;
                                        }
                                        setCif(value);
                                        setFormErrors({ ...formErrors, cif: "" });
                                    }}
                                    required
                                />
                                {formErrors.cif && <div style={styles.fieldError}>{formErrors.cif}</div>}
                            </div>

                            <FormSelect
                                label="Region"
                                value={region}
                                onChange={(e) => setRegion(e.target.value)}
                                options={REGION_OPTIONS}
                                defaultOption="Select Region"
                                required
                            />

                            <div>
                                <FormInput
                                    label="PAN Number"
                                    value={pan_no}
                                    onChange={(e) => {
                                        let value = e.target.value.toUpperCase();
                                        if (value.length > 10) return;
                                        if (value.length <= 5 && !/^[A-Z]*$/.test(value)) {
                                            alert("First 5 characters must be alphabets");
                                            return;
                                        }
                                        if (value.length > 5 && value.length <= 9 && !/^[A-Z]{5}\d*$/.test(value)) {
                                            alert("Characters 6 to 9 must be digits");
                                            return;
                                        }
                                        if (value.length === 10 && !/^[A-Z]{5}\d{4}[A-Z]$/.test(value)) {
                                            alert("Last character must be an alphabet");
                                            return;
                                        }
                                        if (value.length >= 4 && value[3] !== "P") {
                                            alert("4th character must be 'P'");
                                            return;
                                        }
                                        setPan(value);
                                    }}
                                    required
                                />
                                {pan_no.length > 0 && pan_no.length < 10 && (
                                    <div style={styles.fieldError}>PAN must be exactly 10 characters</div>
                                )}
                            </div>

                            <div>
                                <FormInput
                                    label="Mobile Number"
                                    value={amend_mobile}
                                    onChange={(e) => {
                                        const value = e.target.value;
                                        if (!/^\d*$/.test(value)) {
                                            alert("Only numbers are allowed in Mobile Number");
                                            return;
                                        }
                                        if (value.length > 10) return;
                                        setAmendMobile(value);
                                    }}
                                    required
                                />
                                {amend_mobile.length > 0 && amend_mobile.length < 10 && (
                                    <div style={styles.fieldError}>Mobile number must be 10 digits</div>
                                )}
                            </div>
                        </div>

                        <SubmitButton loading={loadingAmend} text="Submit" />
                    </form>
                </div>

                {Array.isArray(amendResponse) && amendResponse.length > 0 && (
                    <div style={{ ...styles.resultsCard, marginTop: "16px" }}>
                        <h3 style={styles.resultsTitle}>Amend CIF Result</h3>
                        <div style={styles.resultsList}>
                            {amendResponse.map((item, i) => {
                                let parsed = null;
                                if (item?.res_data) {
                                    try { parsed = JSON.parse(item.res_data); } catch { parsed = null; }
                                }
                                return (
                                    <div key={i} style={styles.resultItem}>
                                        {parsed ? (
                                            <>
                                                {parsed.CUSTOMER_AMEND && <p><strong>JOURNAL NUMBER:</strong> {parsed.CUSTOMER_AMEND}</p>}
                                            </>
                                        ) : (
                                            <p style={styles.errorText}>{item.res_data || "Invalid response format"}</p>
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
