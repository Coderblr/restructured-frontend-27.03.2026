"use client";

import { User } from "lucide-react";
import { styles } from "../../styles/AppStyles";

export default function HomeView({ user }) {
    return (
        <div>
            <div style={styles.dash_container}>
                {/* Dashboard Text */}
                <div style={styles.pageHeader}>
                    <div>
                        <h1 style={styles.pageTitle}>Dashboard</h1>
                        <p style={styles.pageSubtitle}>Welcome back, {user.first_Name}! Here's your overview</p>
                    </div>
                </div>
                {/* Dashboard Cards */}
                <div style={styles.card_container}>
                    <div style={styles.carddesign}>
                        <div style={{ ...styles.doc_icon_container, backgroundColor: "#bbdeff" }}>
                            <img src="/dashboard/list(1).svg" style={s.docIcon} />
                        </div>
                        <p style={styles.doc_icon_text}>CIF Records</p>
                        <p style={styles.doc_icon_text}>25</p>
                    </div>
                    <div style={styles.carddesign}>
                        <div style={{ ...styles.doc_icon_container, backgroundColor: "#fff3e0" }}>
                            <img src="/dashboard/purpletop.svg"
                                style={st.docIcon} />
                        </div>
                        <p style={styles.doc_icon_text}>CCOD Accounts</p>
                        <p style={styles.doc_icon_text}>20</p>

                    </div>
                    <div style={styles.carddesign}>
                        <div style={{ ...styles.doc_icon_container, backgroundColor: "#f5daff" }}>
                            <img src="/dashboard/wallet.svg"
                                style={sd.docIcon} />
                        </div>
                        <p style={styles.doc_icon_text}>Deposits</p>
                        <p style={styles.doc_icon_text}>15</p>
                    </div>
                </div>

            </div>
            <div style={styles.profile_detail_container}>
                <div style={styles.profile_image_container}>
                    <User style={{ display: "inline" }} size={24} color="#003478" />
                    <h2 style={styles.profileTitle}>Profile Information</h2>
                </div>
                <div style={styles.profile_data_grid}>
                    <div style={styles.profile_data_grid_item}>
                        <div style={styles.profileLabel}>
                            Username:
                        </div>
                        <div style={styles.profileValue}>{user.username}
                        </div>
                    </div>
                    <div style={styles.profile_data_grid_item}>
                        <div style={styles.profileLabel}>First Name:</div>
                        <div style={styles.profileValue}>{user.firstName}</div>

                    </div>
                    <div style={styles.profile_data_grid_item}>
                        <div style={styles.profileLabel}>Last Name:</div>
                        <div style={styles.profileValue}>{user.lastName}</div>
                    </div>
                    <div style={styles.profile_data_grid_item}>
                        <div style={styles.profileLabel}>Department Code:</div>
                        <div style={styles.profileValue}>{user.departmentCode}</div>
                    </div>
                </div>

            </div>
            {/*             <div style={styles.copyright_container}>
                <p style={styles.copyright_text}>©2026 Developed & Maintained by <strong>IT-QA CoE, GITC, SBI v1.0</strong></p>
            </div> */}
            {/* <div style={s.statsGrid}>
                <div style={s.statCard}>
                    <div style={{ ...s.statIcon, backgroundColor: "#e3f2fd" }}>
                        <img src="/dashboard/list(1).svg"
                            style={s.docIcon} />
                    </div>
                    <div style={styles.statContent}>
                        <div style={s.statLabel}>CIF Records</div>
                        <div style={s.statValue}>0</div>
                    </div>



                    <div style={s.statCard}>
                        <div style={{ ...st.statIcon, backgroundColor: "#fff3e0" }}>
                            <img src="/dashboard/purpletop.svg"
                                style={st.docIcon} />
                        </div>
                        <div style={styles.statContent}>
                            <div style={st.statLabel}>CCOD Accounts</div>
                            <div style={st.statValue}>0</div>
                        </div>
                    </div>


                    <div style={s.statCard}>
                        <div style={{ ...sd.statIcon, backgroundColor: "#e8f5e9" }}>
                            <img src="/dashboard/wallet.svg"
                                style={sd.docIcon} />
                        </div>
                        <div style={styles.statContent}>
                            <div style={sd.statLabel}>Deposits</div>
                            <div style={sd.statValue}>0</div>
                        </div>
                    </div>
                </div>
            </div> */}

            {/* <div style={styles.copyright_container}>
                <p style={styles.copyright_text}>©2026 Developed & Maintained by <strong>IT-QA CoE, GITC, SBI v1.0</strong></p>
            </div> */}

        </div>




    );
}

const s = {
    statCard: {
        width: "450px",
        // width: "100%",
        // height: "223px",
        height: "260px",

        // background: "transparent url('/dashboard/Rectangle17819.svg') 0% 0% no-repeat padding-box",
        // boxShadow: "0px 3px 35px #0000001A",
        backgroundImage: "url('/dashboard/Rectangle17819.svg')",
        backgroundRepeat: "no-repeat",
        backgroundSize: " 100% 100%",
        backgroundPosition: "center",
        borderRadius: "15px",
        // opacity: 1,

        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        gap: "10px"
    },

    docIcon: {
        width: "30px",
        height: "30px"
    },


    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        // gap: "0.1rem",
        gap: "1rem",
        marginTop: "2rem",
        // marginBottom: "2rem",
        // marginBottom: "40px",
        justifyItems: "center",
    },

    statIcon: {
        width: "62px",
        height: "62px",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "transparent url('/dashboard/Ellipse584.svg') center/contain no-repeat ",
        // opacity: 1,
        // marginBottom: "50px"
    },

    statValue: {
        fontSize: "1.75rem",
        fontWeight: "600",
        color: "#1e293b",
        margin: "10px 0",
        marginLeft: "49px"

    },

    pageTitle: {
        fontSize: "2rem",
        fontWeight: "700",
        color: "#1e293b",
        marginBottom: "0.25rem",
        marginLeft: "65px",
        marginTop: "50px"

    },

    pageSubtitle: {
        color: "#64748b",
        fontSize: "1rem",
        marginLeft: "65px"
    },

    userProfileCard: {
        backgroundColor: "white",
        padding: "2rem",
        borderRadius: "8px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
        width: "92%",
        margin: "0 auto"
    },
    statLabel: {
        top: "373px",
        left: "600px",
        width: "119px",
        height: "21px",
        /* UI Properties */
        // background: transparent url('img/CIF Records.png') 0% 0 % no - repeat padding- box;
        // opacity: 1
        // marginBottom: "50px",
        fontSize: "20px",
        fontWeight: "700"

    },
}





const st = {
    statIcon: {
        width: "62px",
        height: "62px",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "transparent url('/dashboard/Ellipsepurple.svg') center/contain no-repeat ",
        // marginBottom: "50px"
    },
    docIcon: {
        width: "30px",
        height: "30px"
    },
    statLabel: {
        top: "373px",
        left: "600px",
        width: "119px",
        height: "21px",
        /* UI Properties */
        // background: transparent url('img/CIF Records.png') 0% 0 % no - repeat padding- box;
        // opacity: 1
        // marginBottom: "50px",
        fontSize: "16px",
        fontWeight: "700"

    },
    statValue: {
        fontSize: "1.75rem",
        fontWeight: "600",
        color: "#1e293b",
        margin: "10px 0",
        marginLeft: "49px"

    },

}




const sd = {
    statIcon: {
        width: "62px",
        height: "62px",
        borderRadius: "50%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "transparent url('/dashboard/Ellipseyellow.svg') center/contain no-repeat ",
        // marginBottom: "50px"
    },

    docIcon: {
        width: "30px",
        height: "30px"
    },

    statLabel: {
        top: "373px",
        left: "600px",
        width: "60px",
        height: "21px",
        /* UI Properties */
        // background: transparent url('img/CIF Records.png') 0% 0 % no - repeat padding- box;
        // opacity: 1
        // marginBottom: "50px",
        fontSize: "15px",
        fontWeight: "800"
    },

    statValue: {
        fontSize: "1.75rem",
        fontWeight: "600",
        color: "#1e293b",
        margin: "10px 0",
        marginLeft: "25px"

    },

}




