import { useEffect, useState } from "react";
import global from "../css/Global.module.css";
import { GetAllSlides } from "../services/SlideService";
import { useNavigate } from "react-router-dom";
import { MakeScreen } from "../services/ScreenService";
import screens from "../css/CreateScreen.module.css";
import { Slide } from "../components/Slide";

export default function ScreenCreation() {
    const [slides, setSlides] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        selectedSlides: []
    });

    useEffect(() => {
        GetAllSlides()
            .then(response => {
                if (response?.data?.slides) {
                    setSlides(response.data.slides);
                } else {
                    setSlides([]);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Fout bij het ophalen van slides:", error);
                setLoading(false);
            });
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.description) {
            return;
        }

        MakeScreen(formData.name, formData.description, formData.code, formData.selectedSlides)
            .then(() => {
                navigate('/schermen');
            })
            .catch(() => {
                console.log("Scherm aanmaken mislukt");
            });
    };

    const handleSlideClick = (ClickedSlide) => {
        setFormData(prevState => {
            let selectedSlides = [...prevState.selectedSlides];

            if (selectedSlides.some(slide => slide.id === ClickedSlide.id)) {
                selectedSlides = selectedSlides.filter(slide => slide.id !== ClickedSlide.id);
            } else {
                selectedSlides.push(ClickedSlide);
            }

            return { ...prevState, selectedSlides };
        });
    };

    function navigateScreen(){
        navigate("/schermen");
    }

    return (
        <div className={global.pageContainer}>
            <label className={global.header}>Scherm aanmaken</label>
                <form className={global.formContainerSingle} onSubmit={handleSubmit}>

                <div className={global.formPart}>

                    <div className={global.fieldGroup}>
                        <label>Naam</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>

{/* TODO BUGFIX     <div className={global.fieldGroup}>
                        <label>Koppel Code</label>
                        <input
                            type="text"
                            name="code"
                            value={formData.code}
                            onChange={handleChange}
                        />
                    </div>*/}

                    <div className={global.fieldGroup}>
                        <label>Beschrijving</label>
                        <input
                            type="text"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            required
                        />
                        </div>
                    </div>

                    <div className={global.formPartBig}>
                            <label className={global.generalLabel}>Selecteer slides</label>
                            <div className={screens.slideSelectionContainer}>
                                {slides.length > 0 ? (
                                    slides.map((slide) => (
                                        <div key={slide.id} className={screens.slideOption}>
                                            <div
                                                className={`slidePreview-create-screen ${formData.selectedSlides.includes(slide) ? 'selected' : ''}`}
                                                style={{ backgroundColor: slide.backgroundColor }}
                                                onClick={() => handleSlideClick(slide)}
                                            >
                                                {formData.selectedSlides.includes(slide) && (
                                                    <div className={screens.selectionorder}>
                                                        {formData.selectedSlides.indexOf(slide) + 1}
                                                    </div>
                                                )}
                                                <div className="slide-content">
                                                    <Slide slideData={slide} currentSlideIndex={slide.id} scaleDown />
                                                </div>
                                            </div>

                                        </div>
                                    ))
                                ) : (
                                    <div>Geen slides beschikbaar</div>
                                )}
                                    </div>
                            </div>

                    <div className={global.formPart}>
                        <div className={global.buttonContainerPage}>
                            <button className={global.addButton} type="button" onClick={navigateScreen}>Annuleren</button>
                            <button className={global.addButton}type="submit">Aanmaken</button>
                        </div>
                    </div>
                </form>
            </div>
    );
}