

"use client";
import { useState } from "react";
import { styles } from "../../styles/AppStyles";
import { tellerService } from "../../services/tellerService";

const BOG_ORDER = ["A", "B", "C"];

const isOnlyDigits = (value) => /^\d*$/.test(value);
const isAlphaWithSpaces = (value) => /^[A-Za-z ]*$/.test(value);

export default function TellerResetView() {
    const [region, setRegion] = useState("O");
    const [selectedBog, setSelectedBog] = useState("A");
    const [activeBog, setActiveBog] = useState(null);

    const [tellerNo, setTellerNo] = useState("");
    const [groupNo, setGroupNo] = useState("");
    const [capLevel, setCapLevel] = useState("");
    const [userName, setUserName] = useState("");
    const [branchNo, setBranchNo] = useState("");
    const [userType, setUserType] = useState("");

    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");


    const getRetryOrder = (start) => {
        const i = BOG_ORDER.indexOf(start);
        return [...BOG_ORDER.slice(i), ...BOG_ORDER.slice(0, i)];
    };

    const extractResultFromResponse = (resp) => {
        if (!resp) return "UNKNOWN ERROR";
        if (resp.includes("O.K.")) return "OK";
        return resp.trim();
    };

    const attemptReset = async (bog) => {
        setActiveBog(bog);
        const data = await tellerService.create({
            bog: bog,
            route: region,
            teller_no: tellerNo,
            group_no: groupNo.padStart(2, "0"),
            cap_level: capLevel.padStart(2, "0"),
            user_name: userName,
            branch_no: branchNo,
            user_type: userType,
        });
        console.log("Full response:", data.server_response);
        console.log(data);
        console.log(data.extracted);
        return {
            extracted: extractResultFromResponse(data.server_response),
        };
    };

    const handleSubmit = async () => {
        if (!/^\d{7}$/.test(tellerNo)) {
            setError("Teller Number must be exactly 7 digits");
            return;
        }

        const grp = Number(groupNo);
        if (!(grp >= 1 && grp <= 99)) {
            setError("Group Number must be between 01 and 99");
            return;
        }

        const cap = Number(capLevel);
        if (!(cap >= 1 && cap <= 16)) {
            setError("Capability Level must be between 01 and 16");
            return;
        }

        if (!/^[A-Za-z ]{1,20}$/.test(userName)) {
            setError("Username must contain only alphabets and spaces (max 20)");
            return;
        }

        if (!/^\d{5}$/.test(branchNo)) {
            setError("Branch Number must be exactly 5 digits");
            return;
        }

        if (!/^\d{2}$/.test(userType)) {
            setError("User Type must be exactly 2 digits");
            return;
        }

        setLoading(true);
        setError("");
        setResult(null);

        const order = getRetryOrder(selectedBog);

        for (const bog of order) {
            try {
                const data = await attemptReset(bog);

                setResult({
                    status: data.extracted === "OK" ? "OK" : "FAILED",
                    extracted: data.extracted,
                });
                console.log(data.extracted);
                setLoading(false);
                return;
            } catch {
                continue;
            }
        }

        setResult({
            status: "FAILED",
            extracted: "All retries failed",
        });
        setLoading(false);
    };

    return (
        <div>
            <div style={styles.pageHeader}>
                <h1 style={styles.pageTitle}>Teller Creation</h1>
            </div>

            {error && <div style={styles.fieldError}>{error}</div>}

            <div style={styles.formCard}>
                <div style={styles.formGrid}>
                    {/* Region */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Region</label>
                        <select
                            value={region}
                            onChange={(e) => setRegion(e.target.value)}
                            style={styles.select}
                        >
                            <option value="O">O - UAT</option>
                            <option value="X">X - UAT</option>
                            <option value="Y">Y - UAT</option>
                            <option value="Z">Z - UAT</option>
                            <option value="K">K - Pre-Prod</option>
                            <option value="J">J - Pre-Prod</option>
                            <option value="Y2">Y2 - Pre-Prod</option>
                            <option value="L">L - Pre-Prod</option>
                        </select>
                    </div>

                    {/* Teller Number */}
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

                    {/* Group Number */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Group Number</label>
                        <input
                            style={styles.input}
                            placeholder="ex. 01 to 99"
                            value={groupNo}
                            onChange={(e) => {
                                const val = e.target.value;
                                if (isOnlyDigits(val) && val.length <= 2) {
                                    setGroupNo(val);
                                }
                            }}
                        />
                    </div>

                    {/* Capability Level */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Capability Level</label>
                        <input
                            style={styles.input}
                            placeholder="ex. 01 to 16"
                            value={capLevel}
                            onChange={(e) => {
                                const val = e.target.value;
                                if (val === "") {
                                    setCapLevel(val);
                                    return;
                                }
                                if (!isOnlyDigits(val) || val.length > 2) return;
                                const num = Number(val);
                                if (num >= 1 && num <= 16) {
                                    setCapLevel(val);
                                }
                            }}
                        />
                    </div>

                    {/* User Name */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>User Name</label>
                        <input
                            style={styles.input}
                            placeholder="ex. Nishita Chaudhary"
                            value={userName}
                            onChange={(e) => {
                                const val = e.target.value;
                                if (isAlphaWithSpaces(val) && val.length <= 20) {
                                    setUserName(val);
                                }
                            }}
                        />
                    </div>

                    {/* Branch Number */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Branch Number</label>
                        <input
                            style={styles.input}
                            placeholder="ex. 00437"
                            value={branchNo}
                            onChange={(e) => {
                                const val = e.target.value;
                                if (isOnlyDigits(val) && val.length <= 5) {
                                    setBranchNo(val);
                                }
                            }}
                        />
                    </div>

                    {/* User Type */}
                    <div style={styles.formGroup}>
                        <label style={styles.label}>User Type</label>
                        <select
                            value={userType}
                            onChange={(e) => setUserType(e.target.value)}
                            style={styles.select}
                        >
                            <option value="01">01:Teller</option>
                            <option value="05">05:Parameter Group</option>
                            <option value="10">10:Enquiry-Audit-Inspection</option>
                            <option value="11">11:Enquiry- Admn Office Users</option>
                            <option value="12">12:Controllers/ Monitoring officials at RBOs/ LHOs</option>
                            <option value="13">13:IFAM User at Admin Offices</option>
                            <option value="15">15:KYC AML USERS</option>
                            <option value="20">20:LHO User Admn</option>
                            <option value="21">21:LHO Br+User Admn</option>
                            <option value="22">22:Controller/Auditor</option>
                            <option value="23">23:External Auditor</option>
                            <option value="24">24:Inspecting Officials</option>
                            <option value="26">26:Statutory Central Auditor</option>
                            <option value="27">27:External Branch Auditor</option>
                            <option value="28">28:Wealth Service Manager Group</option>
                            <option value="29">29:External RMME Auditor</option>
                            <option value="30">30:Passbook User</option>
                            <option value="31">31:CAO Officer Signature</option>
                            <option value="32">32:Priority Service Manager Group</option>
                            <option value="33">33:Enquire NRI Customer</option>
                            <option value="40">40:VPIS Custodian</option>
                            <option value="45">45:User Control Officer</option>
                            <option value="50">50:Vault Teller-Accountant</option>
                            <option value="60">60:Cash Officer</option>
                            <option value="70">70:CPC-CRO</option>
                            <option value="77">77:FD Teller</option>
                        </select>

                    </div>
                </div>

                <div style={{ display: "flex", gap: "16px", marginTop: "20px" }}>
                    {BOG_ORDER.map((bog) => (
                        <button
                            key={bog}
                            disabled={loading}
                            onClick={() => setSelectedBog(bog)}
                            style={{
                                padding: "10px 20px",
                                borderRadius: "6px",
                                fontWeight: 600,
                                border:
                                    selectedBog === bog
                                        ? "2px solid #1976d2"
                                        : "1px solid #ccc",
                                backgroundColor:
                                    selectedBog === bog ? "#1976d2" : "#f5f5f5",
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
                        {loading ? "Processing..." : "Create Teller"}
                    </button>

                    {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}
                </div>
            </div>

            {result && (
                <div style={styles.resultsCard}>
                    <h3 style={styles.resultsTitle}>
                        {result.status === "OK"
                            ? "Teller Created Successfully"
                            : "Teller Creation Failed"}
                    </h3>
                    <p>
                        <strong>Status:</strong> {result.extracted}
                    </p>

                </div>
            )}


        </div>
    );
}
