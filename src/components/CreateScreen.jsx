import { useState, useEffect } from 'react';
import { useNavigate } from "react-router-dom";
import { MakeScreen } from "../services/ScreenService";
import { GetAllSlides } from "../services/SlideService";
import { getAllPlaylists } from "../services/PlaylistService";
import screens from "../css/CreateScreen.module.css";
import global from "../css/Global.module.css";

const CreateScreenComponent = () => {
    const [message, setMessage] = useState(null);
    const [isError, setIsError] = useState(false);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        code: '',
        selectedSlides: [],
        selectedPlaylist: null
    });

    const [slides, setSlides] = useState([]);
    const [playlists, setPlaylists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectionMode, setSelectionMode] = useState('slides');

    useEffect(() => {
        Promise.all([
            GetAllSlides(),
            getAllPlaylists()
        ])
            .then(([slidesResponse, playlistsResponse]) => {
                if (slidesResponse?.data?.slides) {
                    setSlides(slidesResponse.data.slides);
                } else {
                    setSlides([]);
                }

                if (playlistsResponse?.playlists) {
                    setPlaylists(playlistsResponse.playlists);
                } else {
                    setPlaylists(playlistsResponse || []);
                }
                setLoading(false);
            })
            .catch(error => {
                console.error("Fout bij het ophalen van gegevens:", error);
                setMessage("Fout bij het ophalen van gegevens.");
                setIsError(true);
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
            setMessage("Naam en beschrijving moeten ingevuld zijn!");
            setIsError(true);
            return;
        }

        let slidesToSend = [];
        let playlistId = null;

        if (selectionMode === 'slides') {
            if (formData.selectedSlides.length === 0) {
                setMessage("Selecteer ten minste één slide!");
                setIsError(true);
                return;
            }
            slidesToSend = formData.selectedSlides;
        } else {
            if (!formData.selectedPlaylist) {
                setMessage("Selecteer een playlist!");
                setIsError(true);
                return;
            }
            playlistId = formData.selectedPlaylist.id;
        }

        MakeScreen(formData.name, formData.description, formData.code, slidesToSend, playlistId)
            .then(response => {
                console.log('Screen aangemaakt:', response);
                setMessage("Scherm succesvol aangemaakt!");
                setIsError(false);

                setTimeout(() => {
                    navigate('/schermen');
                }, 2000);
            })
            .catch(error => {
                console.error('Fout bij het aanmaken van scherm:', error);
                setMessage("Fout bij het aanmaken van een scherm.");
                setIsError(true);
            });
    };

    const handleSlideClick = (clickedSlide) => {
        setFormData(prevState => {
            let selectedSlides = [...prevState.selectedSlides];

            if (selectedSlides.some(slide => slide.id === clickedSlide.id)) {
                selectedSlides = selectedSlides.filter(slide => slide.id !== clickedSlide.id);
            } else {
                selectedSlides.push(clickedSlide);
            }

            return { ...prevState, selectedSlides };
        });
    };

    const handlePlaylistClick = (clickedPlaylist) => {
        setFormData(prevState => ({
            ...prevState,
            selectedPlaylist: prevState.selectedPlaylist?.id === clickedPlaylist.id ? null : clickedPlaylist
        }));
    };

    const switchTab = (mode) => {
        setSelectionMode(mode);
        setFormData(prevState => ({
            ...prevState,
            selectedSlides: [],
            selectedPlaylist: null
        }));
    };

    const renderPlaylistCard = (playlist) => (
        <div
            key={playlist.id}
            className={`${global.card} ${formData.selectedPlaylist?.id === playlist.id ? screens.selected : ''}`}
            onClick={() => handlePlaylistClick(playlist)}
            style={{ cursor: 'pointer' }}
        >
            <div className={global.cardHeader}>
                <h2>{playlist.name}</h2>
            </div>

            <div className={global.cardContent}>
                <div className={global.cardProperty}>
                    <span className={global.propertyValue}>
                        {playlist.description || <em>Geen beschrijving</em>}
                    </span>
                </div>
            </div>
        </div>
    );

    return (
        <form className="create-form" onSubmit={handleSubmit}>
            <div className="form-group">
                <label>Naam</label>
                <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            </div>

            <div className="form-group">
                <label>Connection Code</label>
                <input
                    type="text"
                    name="code"
                    value={formData.code}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label>Beschrijving</label>
                <input
                    type="text"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    required
                />
            </div>

            {loading ? (
                <div className={global.loadingContainer}>
                    <i className="pi pi-spin pi-spinner" style={{ fontSize: '2rem' }}></i>
                    <p>Gegevens laden...</p>
                </div>
            ) : (
                <>
                    <div className={screens.tabContainer}>
                        <div
                            className={`${screens.tab} ${selectionMode === 'slides' ? screens.activeTab : ''}`}
                            onClick={() => switchTab('slides')}
                        >
                            Slides
                        </div>
                        <div
                            className={`${screens.tab} ${selectionMode === 'playlist' ? screens.activeTab : ''}`}
                            onClick={() => switchTab('playlist')}
                        >
                            Playlists
                        </div>
                    </div>

                    {selectionMode === 'slides' ? (
                        <>
                            <div className={screens.slideSelectionContainer}>
                                {slides.length > 0 ? (
                                    slides.map((slide) => (
                                        <div key={slide.id} className={screens.slideOption}>
                                            <div
                                                className={`slidePreview-create-screen ${formData.selectedSlides.some(s => s.id === slide.id) ? 'selected' : ''}`}
                                                style={{backgroundColor: slide.backgroundColor}}
                                                onClick={() => handleSlideClick(slide)}
                                            >
                                                {formData.selectedSlides.some(s => s.id === slide.id) && (
                                                    <div className={screens.selectionorder}>
                                                        {formData.selectedSlides.findIndex(s => s.id === slide.id) + 1}
                                                    </div>
                                                )}
                                                <div className="slide-content">
                                                    <label>{slide.name}</label>
                                                    <div className={screens.slideExample}>
                                                        <div className={screens.slideText}>{slide.slideText}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className={global.emptyState}>
                                        <i className="pi pi-info-circle" style={{fontSize: '2rem'}}></i>
                                        <p>Geen slides beschikbaar</p>
                                    </div>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            <div className={global.cardGrid}>
                                {playlists.length > 0 ? (
                                    playlists.map(renderPlaylistCard)
                                ) : (
                                    <div className={global.emptyState}>
                                        <i className="pi pi-info-circle" style={{fontSize: '2rem'}}></i>
                                        <p>Geen playlists beschikbaar</p>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                    <button type="submit">Maak scherm</button>
                </>
            )}

            {message && (
                <p style={{color: isError ? 'red' : 'green', marginTop: '10px'}}>
                    {message}
                </p>
            )}
        </form>
    );
};

export default CreateScreenComponent;