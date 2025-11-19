import { useState, useEffect } from "react";
import styles from "../css/LogIn.module.css";
import global from "../css/Global.module.css";
import { LoginUser } from "../services/UserService.jsx";
import { useNavigate } from "react-router-dom";
import 'primeicons/primeicons.css';
import {getAllEducation} from "../services/educationService";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [user, setUser] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        setErrorMessage("");
        setLoading(true);

        if (username && password) {
            LoginUser(username, password)
                .then((userData) => {
                    if (userData) {
                        setLoading(false);
                        setIsLoggedIn(true);
                        setUser(userData);
                        sessionStorage.setItem("isLoggedIn", "true");
                        navigate('/');
                    } else {
                        setLoading(false);
                        setErrorMessage("Login mislukt: geen gebruiker gevonden.");
                    }
                })
                .catch((error) => {
                    setLoading(false);
                    console.error("Login error:", error);
                    setErrorMessage("Verkeerde gebruikersnaam of wachtwoord.");
                });
        } else {
            setLoading(false);
            setErrorMessage("Vul zowel je gebruikersnaam als wachtwoord in.");
        }
    };

    useEffect(() => {
        if (user) {
            setIsLoggedIn(true);
        }
    }, [user]);

    return (
        <div className={global.pageContainerOverview}>
            <div className={styles.loginContainer}>
                <label className={styles.header}>Log in</label>
                <form className={styles.formContainer} onSubmit={handleSubmit}>
                    <div className={styles.fieldGroup}>
                        <label className={global.defaultLabel}  htmlFor="username">Gebruikersnaam</label>
                        <input
                            className={global.defaultInput}
                            id="username"
                            name="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>

                    <div className={styles.fieldGroup}>
                        <label className={global.defaultLabel} htmlFor="password">Wachtwoord</label>
                        <div style={{ position: "relative" }}>
                            <input
                                className={global.defaultInput}
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                style={{
                                    width: "100%",
                                    paddingRight: "40px",
                                }}
                            />
                            <i
                                className={`pi ${showPassword ? "pi-eye-slash" : "pi-eye"}`}
                                onClick={() => setShowPassword((prev) => !prev)}
                                style={{
                                    position: "absolute",
                                    right: "10px",
                                    top: "0",
                                    bottom: "-4px",
                                    margin: "auto",
                                    height: "1.2rem",
                                    cursor: "pointer",
                                    fontSize: "1.2rem",
                                    color: "#666",
                                    display: "flex",
                                    alignItems: "center"
                                }}
                            />
                        </div>
                    </div>


                    {errorMessage && <p className={styles.errorMessage}>{errorMessage}</p>}

                    <button type="submit" className={global.addButton} disabled={loading}>
                        {loading ? "Inloggen..." : "Log in"}
                    </button>
                </form>

                {isLoggedIn && user && (
                    <div>
                        <h3>Welcome, {user.username}!</h3>
                        <p>Role: {user.role}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
