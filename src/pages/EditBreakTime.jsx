import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { updateBreakTime } from "../services/BreakTimeService";
import global from "../css/Global.module.css";
import { getAllBreakTimes } from "../services/BreakTimeService";

export default function EditBreakTime() {
    const { breakId } = useParams();
    const [breakData, setBreakData] = useState(null);
    const [message, setMessage] = useState(null);
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        getAllBreakTimes().then(response => {
            const breaks = response?.breaks || [];
            if (breaks && breaks.length > 0) {
                setBreakData(breaks.find(breakTime => breakTime.id === Number(breakId)));
            } else {
                setBreakData(null);
            }
        })
        .catch(error => {
            console.error("Fout bij het ophalen van pauzes:", error);
        });
    }, [breakId]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!breakData) {
            setMessage("Vul alle velden in.");
            setIsError(true);
            return;
        }

        /// TIME VERIFICATION
        if(breakData.startsAt > breakData.endsAt || breakData.startsAt == breakData.endsAt){
            setMessage("Verkeerde tijd!");
            setIsError(true);
            return;
        }

        try {
            await updateBreakTime(breakData)
            navigate("/Pauzes");
        } catch (error) {
            console.error("Error updating pauze:", error);
            alert("Er is een fout opgetreden bij het aanpassen van de pauze.");
        }
    };

    function navigateUser() {
        navigate("/Pauzes");
    }
    
    return (
        <>
            {breakData && (
                <div className={global.pageContainerOverview}>
                    <form className={global.formContainerSingle} onSubmit={handleSubmit}>
                        <label className={global.header}>Pauze aanpassen</label>
                        <div className={global.formPart}>
                            <div className={global.fieldGroup}>
                                <label>Begintijd</label>
                                <input
                                    type="time"
                                    name="newStartsAt"
                                    value={breakData.startsAt}
                                    onChange={(e) => setBreakData(prev => ({ ...prev, startsAt: e.target.value }))}
                                    required
                                />
                            </div>

                            <div className={global.fieldGroup}>
                                <label>Eindtijd</label>
                                <input
                                    type="time"
                                    name="newBeginsAt"
                                    value={breakData.endsAt}
                                    onChange={(e) => setBreakData(prev => ({ ...prev, endsAt: e.target.value }))}
                                    required
                                />
                            </div>

                            <div className={global.formPart}>
                                <div className={global.buttonContainerPage}>
                                    <button className={global.addButton} onClick={navigateUser} type="button">Annuleren</button>
                                    <button className={global.addButton} type="submit">Aanpassen</button>
                                </div>
                            </div>
                        </div>
                        {message && 
                            <p className={isError ? global.errorMessage : global.successMessage}>
                                {message}
                            </p>
                        }
                    </form>
                </div>)
            }
        </>

    );
}