import global from "../css/Global.module.css";
import styles from "../css/Dashboard.module.css";
import { useNavigate } from "react-router";
import { useState, useEffect } from "react";
import { GetCurrentUserDetails } from "../services/UserService.jsx"; // Make sure this is the correct service

export default function Dashboard() {
    const [user, setUser] = useState(null); // State to store the logged-in user details
    const navigateButtons = [
        { name: "Scherm overzicht", icon: "pi pi-desktop", link: "/schermen" },
        { name: "Slide overzicht", icon: "pi pi-clone", link: "/Slide" },
        { name: "Playlist overzicht", icon: "pi pi-list", link: "/Playlists" },
        { name: "Scherm aanmaken", icon: "pi pi-desktop", link: "/schermen/aanmaken" },
        { name: "Slide aanmaken", icon: "pi pi-clone", link: "/Slide/aanmaken" },
        { name: "Playlist aanmaken", icon: "pi pi-list", link: "/Playlists/create" }
    ];

    const navigate = useNavigate();

    useEffect(() => {
        GetCurrentUserDetails()
            .then((response) => {
                setUser(response.user); 
                console.log("User Details:", response.user); 
            })
            .catch((error) => {
                console.error("Failed to fetch user details", error);
            });
    }, []); 

    return (
        <div className={global.pageContainer}>
            <label className={global.header}>
                Welkom bij Slidehub, {user ? user.username || user.name || "Gebruiker" : "Gebruiker"}!
            </label>

            <div className={global.tableContainer}>
            </div>

            <div className={styles.buttonContainer}>
                {navigateButtons.map((buttonInfo) => {
                    return (
                        <button
                            className={styles.dashboardButton}
                            onClick={() => navigate(buttonInfo.link)}
                            key={buttonInfo.name} 
                            type="button"
                        >
                            <i className={buttonInfo.icon} style={{ fontSize: "1.6rem" }}></i>
                            <p>{buttonInfo.name}</p>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}