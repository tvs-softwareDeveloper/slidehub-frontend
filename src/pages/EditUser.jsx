import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GetCurrentUserDetails, GetAllUsers, UpdateUser } from "../services/UserService";
import global from "../css/Global.module.css";

export default function EditUser() {
    const { userId } = useParams();
    const [currentUser, setCurrentUser] = useState(null);
    const [userData, setUserData] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        GetCurrentUserDetails()
        .then(res => setCurrentUser(res.user))
        .catch(error => {
            console.error('Error fetching user details:', error);
            setMessage("Fout bij het fetching van user details.");
            setIsError(true);
        });

        GetAllUsers().then(response => {
            const users = response?.data?.users || [];
            if (users && users.length > 0) {
                setUserData(users.find(user => user.id === Number(userId)));
                console.log(userData);
            } else {
                setUserData(null);
            }
            setLoading(false);
        })
        .catch(error => {
            console.error("Fout bij het ophalen van users:", error);
            setLoading(false);
        });
    }, [userId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!userData) {
            alert("Vul alle velden in.");
            return;
        }

        try {
            await UpdateUser(userData)
            navigate("/gebruikers");
        } catch (error) {
            console.error("Error updating user:", error);
            alert("Er is een fout opgetreden bij het aanpassen van de gebruiker.");
        }
    };

    function navigateUser() {
        navigate("/Gebruikers");
    }
    
    return (
        <>
            {userData && (
                <div className={global.pageContainerOverview}>
                    <form className={global.formContainerSingle} onSubmit={handleSubmit}>
                        <label className={global.header}>Gebruiker aanpassen</label>
                        <div className={global.formPart}>
                            <div className={global.fieldGroup}>
                                <label>Gebruikersnaam</label>
                                <input
                                    type="text"
                                    name="newUsername"
                                    value={userData.username}
                                    onChange={(e) => setUserData(prev => ({ ...prev, username: e.target.value }))}
                                    required
                                />
                            </div>

                            <div className={global.fieldGroup}>
                                <label>E-mailadres</label>
                                <input
                                    type="email"
                                    name="newEmail"
                                    value={userData.email}
                                    onChange={(e) => setUserData(prev => ({ ...prev, email: e.target.value }))}
                                    required
                                />
                            </div>

                            <div className={global.fieldGroup}>
                                <label>Rol gebruiker</label>
                                <select
                                    name="newRole"
                                    value={userData.role}
                                    onChange={(e) => setUserData(prev => ({ ...prev, role: e.target.value }))}
                                    required
                                >
                                    <option value="">Selecteer een nieuwe rol</option>
                                    {currentUser && currentUser.role === "admin" && <option value='admin'>Admin</option>}
                                    <option value="docent">Docent</option>
                                    <option value="receptionist">Receptionist</option>
                                </select>
                            </div>

                            <div className={global.formPart}>
                            <div className={global.buttonContainerPage}>
                                <button className={global.addButton} onClick={navigateUser} type="button">Annuleren</button>
                                <button className={global.addButton} type="submit">Aanpassen</button>
                                </div>
                            </div>

                        </div>
                    </form>
                </div>)
            }
        </>

    );
}