import global from "../css/Global.module.css";
import { GetCurrentUserDetails, MakeUser } from "../services/UserService";
import { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { getAllEducation } from "../services/EducationService";

export default function Users() {
    const [message, setMessage] = useState(null);
    const [isError, setIsError] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [educations, setEducations] = useState([]);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        opleiding: '',
        role: '',
        educationId: null,
    });

    useEffect(() => {
        GetCurrentUserDetails()
        .then(res => setCurrentUser(res.user))
        .catch(error => {
            console.error('Error fetching user details:', error);
            setMessage("Fout bij het fetching van user details.");
            setIsError(true);
        });

        getAllEducation()
        .then(res => setEducations(res.educations))
        .catch(error => {
            console.error('Failed to fetch educations', error);
            setMessage("Fout bij het fetching van opleidingen.");
            setIsError(true);
        })
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log(formData);
        MakeUser(formData.username, formData.email, formData.password, formData.role, formData.educationId)
            .then(response => {
                console.log('User created:', response);
                setMessage("Gebruiker succesvol aangemaakt!");
                setIsError(false);

                setTimeout(() => {
                    navigate('/gebruikers');
                }, 2000);
            })
            .catch(error => {
                console.error('Error creating user:', error);
                setMessage("Fout bij het aanmaken van de gebruiker.");
                setIsError(true);
            });
    };

    function navigateUser() {
        navigate("/gebruikers");
    }

    return (
        <div className={global.pageContainerOverview}>
            <form className={global.formContainerSingle} onSubmit={handleSubmit}>

                <label className={global.header}>Gebruiker aanmaken</label>
                <div className={global.formPart}>

                    <div className={global.fieldGroup}>
                        <label>Gebruikersnaam</label>
                        <input
                            type='text'
                            name='username'
                            value={formData.username}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={global.fieldGroup}>
                        <label>Email</label>
                        <input
                            type='email'
                            name='email'
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={global.fieldGroup}>
                        <label>Wachtwoord</label>
                        <input
                            type='password'
                            name='password'
                            value={formData.password}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className={global.fieldGroup}>
                        <label>Rol gebruiker</label>
                        <select
                            name='role'
                            value={formData.role}
                            onChange={handleChange}
                            required
                        >
                            <option value=''>Selecteer een rol</option>
                            {currentUser && currentUser.role === "admin" && <option value='admin'>Admin</option>}
                            <option value='docent'>Docent</option>
                            <option value='receptionist'>Receptionist</option>
                        </select>
                    </div>

                    <div className={global.fieldGroup}>
                        <label>Opleiding</label>
                        <select
                            name='educationId'
                            value={formData.educationId}
                            onChange={handleChange}
                            required
                        >
                            <option value=''>Selecteer een opleiding</option>
                            {educations.map(education => <option value={education.id}>{education.name}</option>)}
                        </select>
                    </div>

                    <div className={global.formPart}>
                        <div className={global.buttonContainerPage}>
                            <button className={global.addButton} type="button" onClick={navigateUser}>Annuleren</button>
                            <button className={global.addButton} type="submit">Aanmaken</button>
                        </div>
                    </div>
                </div>
                {message && (
                    <p className={isError ? global.errorMessage : global.successMessage}>
                        {message}
                    </p>
                )}
            </form>
        </div>
    );
}