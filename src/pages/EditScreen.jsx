import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GetAllScreens, UpdateScreen } from "../services/ScreenService";
import { GetAllSlides } from "../services/SlideService";
import global from "../css/Global.module.css";
import screens from "../css/CreateScreen.module.css";
import { Slide } from "../components/Slide";

export default function EditScreen() {
    const { screenId } = useParams();
    const [screenData, setScreenData] = useState(null);
    const [newName, setNewName] = useState("");
    const [newDescription, setNewDescription] = useState("");
    const [allSlides, setAllSlides] = useState([]);
    const [selectedSlides, setSelectedSlides] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const screensResponse = await GetAllScreens();
                const slidesResponse = await GetAllSlides();

                const screen = screensResponse?.data?.screens?.find(s => s.id === Number(screenId));
                const allSlides = slidesResponse?.data?.slides || [];

                if (screen) {
                    setScreenData(screen);
                    setNewName(screen.name);
                    setNewDescription(screen.description);
                    const linkedSlideIds = screen.slideIds || [];
                    const linkedSlides = allSlides.filter(slide => linkedSlideIds.includes(Number(slide.id)));
                    setSelectedSlides(linkedSlides);
                }

                setAllSlides(allSlides);
            } catch (error) {
                console.error("Fout bij het ophalen van gegevens:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [screenId]);

    const handleSlideClick = (slide) => {
        setSelectedSlides((prevSelected) => {
            const isAlreadySelected = prevSelected.some(s => Number(s.id) === Number(slide.id));
            return isAlreadySelected
                ? prevSelected.filter(s => Number(s.id) !== Number(slide.id))
                : [...prevSelected, slide];
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!newName || !newDescription) {
            alert("Vul zowel de naam als de beschrijving in.");
            return;
        }

        try {
            await UpdateScreen(Number(screenId), newName, newDescription, selectedSlides);
            navigate("/schermen");
        } catch (error) {
            console.error("Fout bij het aanpassen van het scherm:", error);
            alert("Er is een fout opgetreden bij het aanpassen van het scherm.");
        }
    };

    function navigateScreen(){
        navigate("/schermen");
    };

    return (
        <div className={global.pageContainer}>
            <label className={global.header}>Scherm aanpassen</label>
            <form className={global.formContainerSingle} onSubmit={handleSubmit}>

                <div className={global.formPart}>
                    <div className={global.fieldGroup}>
                        <label>Naam</label>
                        <input
                            type="text"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            required
                        />
                    </div>

                    <div className={global.fieldGroup}>
                        <label>Beschrijving</label>
                        <input
                            type="text"
                            value={newDescription}
                            onChange={(e) => setNewDescription(e.target.value)}
                            required
                        />
                    </div>
                </div>

                <div className={global.formPartBig}>
                    <div>
                        <label className={global.generalLabel}>Selecteer slides</label>
                        <div className={screens.slideSelectionContainer}>
                            {allSlides.length > 0 ? (
                                allSlides.map((slide) => (
                                    <div
                                        key={slide.id}
                                        className={`${screens.slideOption} ${selectedSlides.some(s => s.id === slide.id) ? screens.selected : ""}`}
                                        onClick={() => handleSlideClick(slide)}
                                    >
                                        <Slide
                                            slideData={slide}
                                            className={`slidePreview-create-screen ${selectedSlides.some(s => s.id === slide.id) ? "selected" : ""}`}
                                            scaleDown
                                        />
                                    </div>
                                ))
                            ) : (
                                <div>Geen slides beschikbaar.</div>
                            )}
                        </div>
                    </div>
                </div>
                <div className={global.formPart}>
                    <div className={global.fieldGroup}>
                        <div className={global.buttonContainerPage}>
                            <button type="button" onClick={navigateScreen} className={global.addButton}>Annuleren</button>
                            <button type="submit" className={global.addButton}>Opslaan</button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
}
