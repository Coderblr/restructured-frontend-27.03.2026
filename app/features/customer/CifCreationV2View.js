
import { useState } from "react";
import { styles } from "../../styles/AppStyles";

export default function CifCreationView() {
    const [region, setRegion] = useState("O");
    const [no_cif, setNoCif] = useState(1);
    const [acc_type, setAccType] = useState('PCIF');
    const [cust_type, setCustType] = useState('');
    const [response, setCifResponse] = useState([]);
    const [cifLoading, setCifLoading] = useState(false);
    const [error, setError] = useState("");
    const [no_acc, setNo_acc] = useState(1);
    const [formErrors, setFormErrors] = useState({});
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    const handleCifSubmit = async (e) => {
        e.preventDefault();

        const errors = {};

        if (!no_acc || Number(no_acc) < 1 || Number(no_acc) > 10) {
            errors.no_acc = "Number of accounts must be between 1 and 10";
        }

        if (Object.keys(errors).length > 0) {
            setFormErrors(errors);
            return;
        }
        setCifLoading(true);
        setError("");

        setCifResponse([]);
        setError(null);


try {

            // console.log({
            //     region: region,
            //     no_cif: parseInt(no_cif, 10),
            //     acc_type: acc_type,
            //     cust_type: cust_type,
            // });

            const res = await fetch(`${BASE_URL}/create_cif`, { credentials: "include", method: "POST", headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    region: region,
                    no_cif: parseInt(no_cif, 10),
                    acc_type: acc_type,
                    cust_type: cust_type,
                }),



            }

            );

            console.log({
                region: region,
                no_cif: parseInt(no_cif, 10),
                acc_type: acc_type,
                cust_type: cust_type,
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
            setCifResponse(data);

        } catch (error) {
            console.error("Fetch error:", error);
            if (!error.message.includes('unauthorized')) {
                setCifResponse([{ res_data: JSON.stringify({ ERROR_DESCRIPTION: error.message }) }]);
            }
        } finally {
            setCifLoading(false);
        }
    };

    const downloadCsv = () => {
        if (!response || response.length === 0) {
            alert("No data to download.");
            return;
        }

        let csvContent = "data:text/csv;charset=utf-8,Customer Number\n";
        response.forEach((item) => {
            try {
                const parsedResData = JSON.parse(item.res_data);
                csvContent += `"${parsedResData.CUSTOMER_NUMBER || ""}"\n`;
            } catch (e) {
                console.error("CSV parse error:", e);
            }
        });

        const link = document.createElement("a");
        link.setAttribute("href", encodeURI(csvContent));
        link.setAttribute("download", "cif_data.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div>
            <div style={styles.pageHeader}>
                <div>
                    <h1 style={styles.pageTitle}>CIF Creation</h1>
                    <p style={styles.pageSubtitle}>Generate Customer Information Files for testing</p>
                </div>
            </div>

            <div style={styles.formCard}>
                <div style={styles.formGrid}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Region</label>
                        <select value={region} onChange={(e) => setRegion(e.target.value)} style={styles.select}>
                            <option value="">Select Region</option>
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
                        <label style={styles.label}>Number of CIF</label>
                        <input
                            type="number"
                            min="1"
                            max="10"
                            value={no_cif}
                            onChange={(e) => setNoCif(e.target.value)}
                            onKeyDown={(e) => e.preventDefault()}
                            style={styles.input}
                        // placeholder="Enter quantity (1-10)"
                        />

                        {formErrors.no_acc && (
                            <div style={styles.fieldError}>
                                {formErrors.no_cif}
                            </div>
                        )}
                    </div>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>Account Type</label>
                        <select value={acc_type} onChange={(e) => setAccType(e.target.value)} style={styles.select}>
                            <option value="">Select CIF</option>
                            <option value="PCIF">Personal CIF Creation</option>
                            <option value="NPCIF">Non-Personal CIF Creation</option>
                        </select>
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>Customer Type</label>
                        <select value={cust_type} onChange={(e) => setCustType(e.target.value)} style={styles.select}>
                            <option value="">Select Customer Type</option>
                            <option value="010101">010101:PERSONAL-STAFF-SUPERVISING</option>
                            <option value="01010201">01010201:PERSONAL-STAFF-AWARD-CLERICAL</option>
                            <option value="01010202">01010202:PERSONAL-STAFF-AWARD-SUBORDINATE</option>
                            <option value="010103">010103:PERSONAL-STAFF-FAMILY MEMBER</option>
                            <option value="010201">010201:PERSONAL-PUBLIC-TEACHERS</option>
                            <option value="010203">010203:PERSONAL-PUBLIC-OTHERS</option>
                            <option value="010203">010203:PERSONAL-STAFF-SUPERVISING</option>
                            <option value="01020301">01020301:NRO-FOREIGN TOURIST</option>
                            <option value="01020302">01020302:FOREIGNEMPLOYEE</option>
                            <option value="01020303">01020303:LONG TERM VISA(LTV) HOLDER</option>
                            <option value="01020304">01020304:OCI HOLDER - RESIDENT A/C</option>
                            <option value="01020305">01020305:OTHER</option>
                            <option value="01020307">01020307:FOREIGN STUDENT</option>
                            <option value="010204">010204:PER-PUB-RETD DEFENCE PERSONAL</option>
                            <option value="010205">010205:PERSONAL-PUBLIC-FINANCIAL INCLUSION</option>
                            <option value="010206">010206:PER-PUB-DEFENCE PERSONNEL-ARMY</option>
                            <option value="010207">010207:PER-PUB-DEFENCE PERSONNEL-DSP-AIR FORCE</option>
                            <option value="010208">010208:PER-PUB-DEFENCE PERSONNEL-DSP-NAVY</option>
                            <option value="01020901">01020901:DSP-PENSIONERS-ARMY</option>
                            <option value="01020902">01020902:DSP-PENSIONERS-NAVY</option>
                            <option value="01020903">01020903:DSP-PENSIONERS-AIR FORCE</option>
                            <option value="010210">010210:PER-PUB-DEFENCE PERSONNEL-DSP-AR</option>
                            <option value="010211">010211:PER-PUB-PARAMILITARY SALARY PACKAGE - PMSP</option>
                            <option value="01021101">01021101:PMSP -- PENSIONER</option>
                            <option value="01021102">01021102:ICGSP-PENSIONER</option>
                            <option value="01021112">01021112:INDIAN COAST GUARD SAL PACKAGE( ICGSP )</option>
                            <option value="010212">010212: PERSONAL-PUBLIC-OTHERS</option>
                            <option value="010214">010214:RAILWAYS EMPLOYEES</option>
                            <option value="010215">010215:STATE GOVERNMENT SALARY PACKAGE (SGSP)</option>
                            <option value="010216">010216:DEFN. SAL. PACKAGE- GEN RESERVE ENGG FORCE(GREF)</option>
                            <option value="010217">010217:POLICE SALARY PACKAGE (PSP)</option>
                            <option value="010218">010218:BROKING CLIENTS"ANAGRAM CAPITAL LTD"</option>
                            <option value="010219">010219:CAG- SALARY PACKAGE A/C HOLDER</option>
                            <option value="010220">010220:MCG- SALARY PACKAGE A/C HOLDER</option>
                            <option value="010221">010221:CENTRAL GOVERNMENT SALARY PACKAGE (CGSP)</option>
                            <option value="010222">010222:CORPORATE SALARY PACKAGE</option>
                            <option value="010223">010223:PERSONAL(INDIVIDUAL) -BUSINESS CORRESPODENT</option>
                            <option value="010224">010224:PER-PUBLIC-IND-OTP-e-KYC</option>
                            <option value="010226">010226:SUKANYA SAMRIDHI</option>
                            <option value="010227">010227:PER-PUB-YONOVKYC</option>
                            <option value="010228">010228:PUBLIC-INDIVIDUAL-COLENDING</option>
                            <option value="0105">0105:PERSONAL-JLG</option>
                            <option value="012401">012401:Pool Purchase(NKYC) - Individual</option>
                            <option value="02">02:NON PERSONAL-FIRMS-PROPRIETORY (JPB)</option>
                            <option value="020101">020101:NON PERSONAL-GOVERNMENT-CENTRAL</option>
                            <option value="020102">020102:NON PERSONAL-GOVERNMENT-STATE</option>
                            <option value="02010301">02010301:NON PERSONAL-GOVERNMENT-FOREIGN-EMBASSIES</option>
                            <option value="02010302">02010302:NON PERSONAL-GOVERNMENT-FOREIGN-OTHERS</option>
                            <option value="020201">020201:NON PERSONAL-PUBLIC-TEACHERS</option>
                            <option value="020202">020202:NON PERSONAL-QUASI GOVERNMENT-OTHERS</option>
                            <option value="020301">020301:NON PERSONAL-STATUTORY BODIES- UNDER STATE STATUTE</option>
                            <option value="020302">020302:NON PERSONAL-STATUTORY BODIES- UNDER CNTRL STATUTE</option>
                            <option value="02040101">02040101:NON PERSONAL-LIMITED CO'S-PUBLIC SECTOR-CENTRAL</option>
                            <option value="02040102">02040102:NON PERSONAL-LIMITED CO'S-PUBLIC SECTOR-STATE</option>
                            <option value="020402">020402:NON PERSONAL-LIMITED CO'S-PUBLIC</option>
                            <option value="02040201">02040201:NON PERSONAL - LIMITED COMPANIES - PUBLIC ( NPO )</option>
                            <option value="02040209">02040209:NON PERSONAL-LIMITED CO'S-PUBLIC(NBFC-CLM)</option>
                            <option value="020403">020403:NON PERSONAL-LIMITED CO'S-PRIVATE</option>
                            <option value="02040301">02040301:NON PERSONAL - LIMITED COMPANIES - PRIVATE-( NPO )</option>
                            <option value="02040309">02040309:NON PERSONAL-LIMITED CO'S-PRIVATE(NBFC-CLM)</option>
                            <option value="020404">020404:NON PERSONAL-LIMITED CO'S-LISTED</option>
                            <option value="020501">020501:NON PERSONAL-FOREIGN COMPANIES- MNC'S</option>
                            <option value="020502">020502:NON PERSONAL-FOREIGN COMPANIES- OTHERS</option>
                            <option value="020601">020601:NON PERSONAL-FIRMS-PROPRIETORY</option>
                            <option value="02060102">02060102:NON PERSONAL-FIRMS -PROPRIETORY(JPB)</option>
                            <option value="02060109">02060109:NON PERSONAL-FIRMS-PROPRIETORY(NBFC-CLM)</option>
                            <option value="020602">020602:NON PERSONAL-FIRMS-PARTNERSHIP</option>
                            <option value="02060209">02060209:NON PERSONAL-FIRMS-PARTNERSHIP(NBFC-CLM)</option>
                            <option value="020603">020603:NON PERSONAL-FIRMS-OTHER FIRMS</option>
                            <option value="02060409">02060409:NON PERSONAL-FIRMS-PARTNERSHIP(NBFC-CLM)</option>
                            <option value="0207">0207:NON PERSONAL-COOPERATIVE</option>
                            <option value="020701">020701:NON PERSONAL-SOCIETIES</option>
                            <option value="02070108">02070108:NON PERSONAL-COOPERATIVE(NBFC-CLM)</option>
                            <option value="02070109">02070109:NON PERSONAL-SOCIETIES(NBFC-CLM)</option>
                            <option value="020702">020702:NON PERSONAL-SOCIETIES ( NPO )</option>
                            <option value="0208">0208:NON PERSONAL-TRUSTS</option>
                            <option value="020801">020801:NON PERSONAL - TRUSTS ( NPO )</option>
                            <option value="02080109">02080109:NON PERSONAL-TRUSTS (NBFC-CLM)</option>
                            <option value="0209">0209:NON PERSONAL-CLUBS</option>
                            <option value="0210">0210:NON PERSONAL-ASSOCIATIONS</option>
                            <option value="0211">0211:NON PERSONAL-NGO'S</option>
                            <option value="0212">0212:NON PERSONAL-JUDICIARY</option>
                            <option value="021301">021301:NON PERSONAL-BANKS-FOREIGN</option>
                            <option value="02130201">02130201:NON PERSONAL-BANKS-DOMESTIC-COOPERATIVES</option>
                            <option value="02130202">02130202:NON PERSONAL-BANKS-DOMESTIC-PUBLIC SECTOR</option>
                            <option value="02130203">02130203:NON PERSONAL-BANKS-DOMESTIC-PRIVATE SECTOR</option>
                            <option value="02130204">02130204:NON PERSONAL-BANKS-DOMESTIC-LOCAL AREA BANKS</option>
                            <option value="02130205">02130205:NON PERSONAL-BANKS-DOMESTIC-REGIONAL RURAL BANKS</option>
                            <option value="02130206">02130206:NON PERSONAL-BANKS-DOMESTIC-OTHER GOVT.OWN BANKS</option>
                            <option value="02130207">02130207:NON PERSONAL-BANKS-DOMESTIC-OTHER BANKS</option>
                            <option value="02130208">02130208:Central Scheme of Int Subsidy on Edn Loans for EWS</option>
                            <option value="021303">021303:NON SCHEDULED BANK</option>
                            <option value="0214">0214:NON PERSONAL-DOMESTIC NON BANKING FINANCE CO'S</option>
                            <option value="0215">0215:NON PERSONAL-WHITE LABEL ATM VENDOR</option>
                            <option value="021501">021501:NON PERSONAL-FINANCIAL INSTITUTION-FOREIGN</option>
                            <option value="021502">021502:NON PERSONAL-FINANCIAL INSTITUTION-DOMESTIC</option>
                            <option value="0216">0216:NON PERSONAL-HINDU UNDEVIDED FAMILIES</option>
                            <option value="0217">0217:NON PERSONAL-GROUP CUSTOMERS</option>
                            <option value="021701">021701:NON PERSONAL-OTHERS-GROUP CUSTOMERS</option>
                            <option value="021702">021702:NON PERSONAL-OTHERS-NOTIONAL CUSTOMERS</option>
                            <option value="021703">021703:SHG-MIXED GROUP</option>
                            <option value="021704">021704:SHG- ALL MALE MEMBERS</option>
                            <option value="021705">021705:SHG- ALL FEMALE MEMBERS</option>
                            <option value="021706">021706:PRIMARY DEALER</option>
                            <option value="021707">021707:MULTILATERAL BODIES (BIS, IMF,MDB)</option>
                            <option value="021708">021708:MUTUAL FUND OR OTHERS ASSET MANAGEMENT CO</option>
                            <option value="0218">0218:NON-PERSONAL-JLG</option>
                            <option value="0219">0219:STAFF ASSOCIATION/SOCITIES</option>
                            <option value="0220">0220:NON PERSONAL-APMC/MANDIS TRADER</option>
                            <option value="0221">0221:NON PERSONAL -BUSINESS CORRESPODENT</option>
                            <option value="0222">0222:NON PER : OFFICE A/C(INTERNAL)</option>
                            <option value="022301">022301:NBFC-ASSET FINANCE CO OTHER</option>
                            <option value="022302">022302: NBFC-HOUSING FINANCE CO</option>
                            <option value="022303">022303:NBFC-INFRASTRUCTURE FINANCE CO</option>
                            <option value="022304">022304:NBFC-GOLD LOAN CO</option>
                            <option value="022305">022305:NBFC-MFI</option>
                            <option value="022306">022306:NBFC-NON DEP TAKING SYSEMATICALLY IMP</option>
                            <option value="022307">022307:Non Personal-Individual-CO-Lending</option>
                            <option value="022401">022401:Pool Purchase(NKYC) - Non-Individual</option>
                            <option value="03">03:DEFAULT MIGRATION</option>
                        </select>
                    </div>

                </div>

                {error && <div style={styles.errorMsg}>{error}</div>}

                <button onClick={handleCifSubmit} style={styles.primaryButton} disabled={cifLoading}>
                    {cifLoading ? "Generating..." : "Generate CIF Records"}
                </button>
            </div>

            {response && response.length > 0 && (
                <div style={styles.resultsCard}>
                    <div style={styles.resultsHeader}>
                        <h3 style={styles.resultsTitle}>Generated Records ({response.length})</h3>
                        <button onClick={downloadCsv} style={styles.downloadButton}>
                            Download CSV
                        </button>
                    </div>
                    <div style={styles.resultsList}>
                        {response.map((item, index) => {
                            try {
                                const parsedResData = JSON.parse(item.res_data);
                                // return (
                                //     <div key={index} style={styles.resultItem}>
                                //         <div style={styles.resultNumber}>{index + 1}</div>
                                //         <div style={styles.resultContent}>
                                //             <span style={styles.resultLabel}>Customer Number:</span>
                                //             <span style={styles.resultValue}>{parsedResData.CUSTOMER_NUMBER}
                                //                 {parsedResData.ERROR_DESCRIPTION && <p style={styles.errorText}><strong>Error:</strong> {parsedResData.ERROR_DESCRIPTION}</p>}
                                //             </span>
                                //         </div>
                                //     </div>
                                // );
                                return (
                                    <div key={index} style={styles.resultItem}>
                                        <div style={styles.resultNumber}>{index + 1}</div>
                                        <div style={styles.resultContent}>
                                            {/* If CUSTOMER_NUMBER exists and is not empty, show it */}
                                            {parsedResData.CUSTOMER_NUMBER ? (
                                                <>
                                                    <span style={styles.resultLabel}>Customer Number:</span>
                                                    <span style={styles.resultValue}>{parsedResData.CUSTOMER_NUMBER}</span>
                                                </>
                                            ) : (
                                                /* Otherwise, show CIF Creation and the Error Code */
                                                <>
                                                    <span style={styles.resultLabel}>CIF Creation:</span>
                                                    <span style={styles.resultValue}>{parsedResData.CIF_CREATION}</span>
                                                    {parsedResData.ERROR_CODE && (
                                                        <p style={styles.errorText}>
                                                            <strong>Error Code:</strong> {parsedResData.ERROR_CODE}
                                                        </p>
                                                    )}
                                                </>
                                            )}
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
    );
}

