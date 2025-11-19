import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import global from "../css/Global.module.css";
import screens from "../css/CreateScreen.module.css";
import { createPlaylist, editPlaylist } from "../services/PlaylistService";
import { GetAllSlides } from "../services/SlideService";
import { GetCurrentUserDetails } from "../services/UserService";
import { getAllPlaylists } from "../services/PlaylistService";
import { Slide } from "../components/Slide";
export default function PlaylistManager() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = !!id;
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [availableSlides, setAvailableSlides] = useState([]);
  const [selectedSlides, setSelectedSlides] = useState([]);
  const [loading] = useState(false);
  const [loadingSlides, setLoadingSlides] = useState(true);
  const [message, setMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    fetchAvailableSlides();
  }, []);
  const fetchAvailableSlides = async () => {
    try {
      setLoadingSlides(true);
      const response = await GetAllSlides();
      const slidesData = response.data?.slides || response.slides || [];
      setAvailableSlides(slidesData);
    } catch (error) {
      console.error("Error fetching available slides:", error);
      setAvailableSlides([]);
    } finally {
      setLoadingSlides(false);
    }
  };
  useEffect(() => {
    const fetchPlaylist = async () => {
      if (!isEditing) return; 
      try {
        const allPlaylistsResponse = await getAllPlaylists();
        const allPlaylists = allPlaylistsResponse.playlists || [];//pakt de behorde aray
        const playlistData = allPlaylists.find((p) => p.id === parseInt(id));//vergelijkt id in url met id in array

        if (playlistData) {
          setName(playlistData.name || "");
          setDescription(playlistData.description || "");
          setSelectedSlides(playlistData.slides || []);
        }
      } catch (error) {
        console.error("Fout bij ophalen van playlists:", error);
      }
    };

    fetchPlaylist();
  }, [id, isEditing]);

  const handleSave = async (e) => {
    if (e) e.preventDefault(); 

    if (!name.trim()) {
      setMessage("Playlist naam is verplicht!");
      setIsError(true);
      return;
    }

    try {

      const currentUserResponse = await GetCurrentUserDetails();
      const currentUser = currentUserResponse.user; 

      if (!currentUser || !currentUser.educationId) {
        setMessage("Kan educationId van gebruiker niet ophalen.");
        setIsError(true);
        return;
      }

      const playlistData = {
        name,
        description,
        slides: selectedSlides.map((slide) => ({ id: slide.id })), // ← alleen id
        parentEducation: {
          id: currentUser.educationId,
        },
      };

      setMessage("Bezig met opslaan...");
      console.log("Sending playlist data:", playlistData);

      // maakt of bewerk playlist
      if (isEditing) {
        await editPlaylist(id, playlistData);
        setMessage("Playlist succesvol bijgewerkt!");
      } else {
        await createPlaylist(playlistData);
        setMessage("Nieuwe playlist succesvol aangemaakt!");
      }

      setIsError(false);
      navigate("/playlists");
    } catch (error) {
      console.error("Error saving playlist:", error);
      setMessage("Fout bij het opslaan van de playlist.");
      setIsError(true);
    }
  };
  const handleSlideClick = (clickedSlide) => {
    setSelectedSlides((prevState) => {
      let newSelectedSlides = [...prevState];
      // als slide al geselecteerd is, verwijder deze dan
      if (newSelectedSlides.some((slide) => slide.id === clickedSlide.id)) {
        newSelectedSlides = newSelectedSlides.filter(
          (slide) => slide.id !== clickedSlide.id
        );
      } else {
        // voeg slide toe aan selectie
        newSelectedSlides.push(clickedSlide);
      }
      return newSelectedSlides;
    });
  };
  if (loading) {
    return (
      <div className={global.loadingContainer}>
        <i className="pi pi-spin pi-spinner" style={{ fontSize: "2rem" }}></i>
        <p>Gegevens laden...</p>
      </div>
    );
  }
  return (
    <div className={global.pageContainer}>
      <h1 className={global.header}>
        {isEditing ? "Bewerk Playlist" : "Nieuwe Playlist"}
      </h1>
      <form className="create-form" onSubmit={(e) => handleSave(e)}>
        <div className={global.formContainerSingle}>
          <div className={global.formPart}>
            <div className="form-group">
              <label>Naam</label>
              <input
                type="text"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={global.textInput}
                required
                style={{ marginLeft: "57px", marginBottom: "10px" }}
              />
            </div>
            <div className="form-group">
              <label>Beschrijving</label>
              <input
                type="text"
                name="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={global.textInput}
                required
              />
            </div>
          </div>
        </div>
        {loadingSlides ? (
          <div>Slides worden geladen...</div>
        ) : (
          <>
            <div className="label-container">
              <label>Selecteer slides</label>
            </div>

            <div className={screens.slideSelectionContainer}>
              {availableSlides.length > 0 ? (
                availableSlides.map((slide) => (
                  <div key={slide.id} className={screens.slideOption}>
                    <div
                      className={`slidePreview-create-screen ${
                        selectedSlides.some((s) => s.id === slide.id)
                          ? "selected"
                          : ""
                      }`}
                      style={{ backgroundColor: slide.backgroundColor }}
                      onClick={() => handleSlideClick(slide)}
                    >
                      {selectedSlides.some((s) => s.id === slide.id) && (
                        <div className={screens.selectionorder}>
                          {selectedSlides.findIndex((s) => s.id === slide.id) +
                            1}
                        </div>
                      )}
                      <Slide slideData={slide} className="slide-content" scaleDown />
                    </div>
                  </div>
                ))
              ) : (
                <div>Geen slides beschikbaar</div>
              )}
            </div>
            <div className={global.buttonContainer}>
              <Button
                label={isEditing ? "Wijzigingen opslaan" : "Playlist aanmaken"}
                icon="pi pi-save"
                className={global.addButton}
                onClick={handleSave}
              />
              <Button
                label="Terug"
                icon="pi pi-arrow-left"
                className="p-button-secondary"
                onClick={() => navigate("/playlists")}
              />
            </div>
          </>
        )}
        {message && (
          <p
            style={{
              color: isError ? "red" : "green",
              marginTop: "10px",
              textAlign: "center",
            }}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
