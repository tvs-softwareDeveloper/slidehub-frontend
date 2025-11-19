import { Sidebar } from 'primereact/sidebar';
import { useState } from 'react';
import { LogoutUser } from '../services/UserService';
import styles from "../css/Sidenav.module.css";

export default function Sidenav() {
    const [visible, setVisible] = useState(false);
    const navItems = [
        { name: "Schermen", icon: "pi pi-desktop", link: "/Schermen" },
        { name: "Slides", icon: "pi pi-clone", link: "/Slide" },
        { name: "Gebruikers", icon: "pi pi-users", link: "/Gebruikers" },
        { name: "Playlist", icon: "pi pi-list", link: "/Playlists" },
        { name: "Vakanties", icon: "pi pi-calendar-clock", link: "/Vakanties" },
        { name: "Pauzes", icon: "pi pi-clock", link: "/Pauzes" },
        { name: "Widgets", icon: "pi pi-th-large", link: "/Widgets" },
        { name: "Raspberry", icon: "pi pi-wifi", link: "/raspberries" },
        { name: "Opleidingen", icon: "pi pi-building", link: "/opleidingen" },
        { name: "Uitloggen", icon: "pi pi-sign-out" }
    ];

    function getNavItems() {
        const itemList = [];
        navItems.forEach(item => {
            const isLogout = item.name === "Uitloggen";

            itemList.push(
                <div key={item.name} className={styles.navItem}>
                    {isLogout ? (
                        <button
                            onClick={() => {
                                LogoutUser();
                                window.location.href = "/login";
                            }}
                            className={styles.logoutButton}
                        >
                            <label className={styles.navLabel}>{item.name}</label>
                            <i className={`${item.icon} ${styles.iconStyle}`} style={{ fontSize: '1.5rem' }}></i>
                            <br />
                        </button>
                    ) : (
                        <a href={item.link}>
                            <label className={styles.navLabel}>{item.name}</label>
                            <i className={`${item.icon} ${styles.iconStyle}`} style={{ fontSize: '1.5rem' }}></i>
                            <br />
                        </a>
                    )}
                </div>
            );
        });
        return itemList;
    }

    return (
        <div>
            <Sidebar className={styles.sidenav} visible={visible} onHide={() => setVisible(false)} content={
                <div className={styles.listItems}>
                    <a href="/" className={styles.navHeader}>Dashboard</a>
                    {getNavItems()}

                </div>
            }>
            </Sidebar>
            <div className={styles.sidenavClosed} onClick={() => setVisible(true)}>
                <div className={styles.iconsClosed}>
                    <i className="pi pi-home" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-desktop" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-clone" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-users" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-list" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-calendar-clock" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-clock" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-th-large" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-wifi" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-building" style={{ fontSize: '1.5rem' }}></i>
                    <i className="pi pi-sign-out" style={{ fontSize: '1.5rem' }}></i>
                </div>

            </div>
        </div>
    );
}