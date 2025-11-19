import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { GetAllScreens } from "../services/ScreenService";
import { GetAllSlides } from "../services/SlideService";
import global from "../css/Global.module.css";
import styles from "../css/Screen.module.css";
import { Slide } from "../components/Slide";

export default function ViewScreen() {
    const { screenId } = useParams();
    const [slides, setSlides] = useState([]);
    const [screen, setScreen] = useState(null);
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

    useEffect(() => {
        const fetchScreenData = async () => {
            setCurrentSlideIndex(0);

            try {
                const screensResponse = await GetAllScreens();
                const slidesResponse = await GetAllSlides();
                console.log("Slides response:", slidesResponse.data);
                const foundScreen = screensResponse?.data?.screens?.find(
                    s => s?.id === Number(screenId)
                );

                if (foundScreen) {
                    setScreen(foundScreen);
                    const allSlides = slidesResponse?.data?.slides || [];

                    const matchedSlides = allSlides.filter(slide =>
                        foundScreen.slideIds?.includes(slide.id)
                    );

                    setSlides(matchedSlides);
                } else {
                    setScreen(null);
                    setSlides([]);
                }
            } catch (error) {
                console.error("Fout bij het ophalen van scherm/slides:", error);
            }
        };

        fetchScreenData();
    }, [screenId]);

    useEffect(() => {
        let timer;
        if (slides.length > 0) {
            const currentSlide = slides[currentSlideIndex];
            const slideDuration = currentSlide?.duration * 1000 || 5000;

            timer = setTimeout(() => {
                setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length);
            }, slideDuration);
        }

        return () => clearTimeout(timer);
    }, [currentSlideIndex, slides]);

    return (
        <div className={global.pageContainer}>
            {slides.length > 0 ? (
                <Slide slideData={slides[currentSlideIndex]} currentSlideIndex={currentSlideIndex} className={styles.slideExample} />
            ) : (
                <p>Geen slides gevonden voor dit scherm.</p>
            )}
        </div>
    );
}
