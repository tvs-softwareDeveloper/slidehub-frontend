import global from "../css/Global.module.css";
import { useState } from 'react';
import { useNavigate } from "react-router-dom";
import { createBreakTime } from "../services/BreakTimeService";

export default function CreateBreakTime() {
    const [message, setMessage] = useState(null);
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        startsAt : '',
        endsAt: '',
    });
    
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        /// TIME VERIFICATION
        if(formData.startsAt > formData.endsAt || formData.startsAt == formData.endsAt){
            setMessage("Verkeerde tijd!");
            setIsError(true);
            return;
        }

        createBreakTime(formData.startsAt, formData.endsAt)
            .then(response => {
                setMessage("Pauze succesvol aangemaakt!");
                setIsError(false);

                setTimeout(() => {
                    navigate('/Pauzes');
                }, 2000);
            })
            .catch(error => {
                console.error('Error creating breaktime:', error);
                setMessage("Fout bij het aanmaken van de pauze.");
                setIsError(true);
            });
    };

    function navigateUser() {
        navigate("/Pauzes");
    }

    return (
        <div className={global.pageContainerOverview}>
            <form className={global.formContainerSingle} onSubmit={handleSubmit}>

                <label className={global.header}>Pauze aanmaken</label>
                <div className={global.formPart}>

                    <div className={global.fieldGroup}>
                        <label>Begintijd</label>
                        <input
                            type='time'
                            name='startsAt'
                            value={formData.startsAt}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div className={global.fieldGroup}>
                        <label>Eindtijd</label>
                        <input
                            type='time'
                            name='endsAt'
                            value={formData.endsAt}
                            onChange={handleChange}
                            required
                        />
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