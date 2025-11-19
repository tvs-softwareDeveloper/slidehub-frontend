import global from "../css/Global.module.css";
import { useState, useEffect } from "react";
import PlaylistItem from "../components/playlistDrag.jsx";
import {
  GetAllScreens,
  DeleteScreen,
  updateScreenPlaylist,
} from "../services/ScreenService";
import { useNavigate } from "react-router-dom";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import "primeicons/primeicons.css";
import { dropTargetForElements } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";
import { getAllPlaylists } from "../services/PlaylistService";

export default function OverviewScreens() {
  const [screens, setScreens] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const [playlists, setPlaylists] = useState([]);
  const [loadingPlaylists, setLoadingPlaylists] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const confirmDelete = (screenId) => {
    confirmDialog({
      message: "Weet je zeker dat je dit scherm wilt verwijderen?",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Ja",
      rejectLabel: "Nee",
      accept: () => handleDeleteScreen(screenId),
    });
  };

  useEffect(() => {
    fetchScreens();
    fetchPlaylists();
  }, []);

  const fetchScreens = async () => {
    try {
      setLoading(true);
      const response = await GetAllScreens();
      setScreens(response?.data?.screens || []);
    } catch (error) {
      console.error("Fout bij het ophalen van schermen:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPlaylists = async () => {
    try {
      setLoadingPlaylists(true); // om bij te houden dat we laden voor de loading icon
      const data = await getAllPlaylists();
      setPlaylists(data.playlists || data);
    } catch (error) {
      console.error("Fout bij het ophalen van playlists:", error);
    } finally {
      setLoadingPlaylists(false);
    }
  };

  const handleViewScreen = (screenId) => {
    window.open(`/bekijkscherm/${screenId}`, "_blank");
  };

  const handleEditScreen = (screenId) => {
    navigate(`/schermen/aanpassen/${screenId}`);
  };

    const handleDeleteScreen = (screenId) => {
        DeleteScreen(screenId).then(() => window.location.reload())
        .catch(error => {
            console.error("Er is een fout opgetreden bij het verwijderen van het scherm:", error);
        });
    }

  return (
    <div className={global.container}>
      <div className={global.pageContainerOverview}>
        <ConfirmDialog />
        <h1 className={global.header}>Scherm overzicht</h1>

        {loading ? (
          <div className={global.loadingContainer}>
            <i
              className="pi pi-spin pi-spinner"
              style={{ fontSize: "2rem" }}
            ></i>
            <p>Gegevens laden...</p>
          </div>
        ) : (
          <div className={global.cardGrid}>
            {screens.length > 0 ? (
              screens.map((screen) => (
                <div
                  key={screen.id}
                  className={global.card}
                  ref={(element) => {
                    if (!element) return;
                    dropTargetForElements({
                      // dropTargetForElements maakt dit element een droptarget
                      element,
                      getIsSticky: () => true, // zorgt dat element sticky s voor drag drop
                      onDrop: async ({ source }) => {
                        // dt gebeurt als er iets op dit element wordt gedropt
                        if (source.data.type === "PLAYLIST") {
                          // controleert of het een playlist is
                          const playlistId = source.data.playlistId;

                          try {
                            // backend updaten het scherm koppelen aan de playlis
                            await updateScreenPlaylist(screen.id, playlistId);

                            // frontend state updaten zodat de UI direct verandert
                            setScreens((prev) =>
                              prev.map((s) =>
                                // prev.map maakt een nieuwe array van schermen
                                // s is hier het huidige scherm object in prev
                                s.id === screen.id
                                  ? {
                                      ...s,// behoud alle andere properties van s
                                      playlist: playlists.find(
                                        (p) => p.id === playlistId// voegt playlist toe van state
                                      ) || { id: playlistId },
                                    }
                                  : s
                              )
                            );
                          } catch (error) {
                            console.error(
                              "Fout bij toewijzen playlist aan scherm:",
                              error
                            );
                          }
                        }
                      },
                    });
                  }}
                >
                  <div className={global.cardHeader}>
                    <h2>{screen.name}</h2>
                    <div className={global.cardActions}>
                      <button
                        className={`${global.iconButton} ${global.editButton}`}
                        title="Bewerk scherm"
                        onClick={() => handleEditScreen(screen.id)}
                      >
                        <i className="pi pi-pencil"></i>
                      </button>
                      <button
                        className={global.iconButton}
                        title="Verwijder scherm"
                        onClick={() => confirmDelete(screen.id)}
                      >
                        <i className="pi pi-trash"></i>
                      </button>
                    </div>
                  </div>

                  <div className={global.cardContent}>
                    <div className={global.cardProperty}>
                      <span className={global.propertyLabel}>ID:</span>
                      <span className={global.propertyValue}>{screen.id}</span>
                    </div>
                  </div>

                  <div className={global.cardFooter}>
                    {screen.playlist && (
                      <p style={{ textAlign: "left", marginRight: 90 }}>
                        Playlist: {screen.playlist.name}
                      </p>
                    )}
                    <button
                      className={global.linkButton}
                      onClick={() => handleViewScreen(screen.id)}
                    >
                      <i className="pi pi-external-link"></i> Open scherm
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className={global.emptyState}>
                <i
                  className="pi pi-info-circle"
                  style={{ fontSize: "2rem" }}
                ></i>
                <p>Geen schermen gevonden</p>
              </div>
            )}
          </div>
        )}

        <div
          className={global.cardFooter}
          style={{ justifyContent: "center", marginTop: "2rem" }}
        >
          <button
            className={global.addButton}
            onClick={() => navigate("/schermen/aanmaken")}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "0.75rem 1.5rem",
            }}
          >
            <i className="pi pi-plus"></i> Scherm toevoegen
          </button>
        </div>
      </div>

      {/* Sidebar met playlists */}
      <button
        onClick={() => setIsSidebarOpen(true)}
        style={{
          position: "fixed",
          top: "50%",
          right: "0",
          transform: "translateY(-50%)",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          padding: "1rem",
          borderTopLeftRadius: "0.75rem",
          borderBottomLeftRadius: "0.75rem",
          cursor: "pointer",
          boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          zIndex: 1000,
        }}
      >
        <i className="pi pi-list" style={{ fontSize: "1.2rem" }}></i>
      </button>

      <div
        style={{
          position: "fixed",
          top: 0,
          right: isSidebarOpen ? 0 : "-500px",
          width: "500px",
          height: "100vh",
          background: "rgba(255, 255, 255, 0.2)",
          backdropFilter: "blur(12px)",
          borderLeft: "1px solid rgba(255,255,255,0.3)",
          boxShadow: "-4px 0 20px rgba(0,0,0,0.3)",
          transition: "right 0.3s ease",
          zIndex: 999,
        }}
      >
        <button
          onClick={() => setIsSidebarOpen(false)}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            background: "none",
            border: "none",
            fontSize: "1.5rem",
            color: "black",
            cursor: "pointer",
          }}
        >
          ✕
        </button>

        <h2 style={{ margin: "2rem 1rem 1rem 1rem", color: "white" }}>
          Playlisten
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "1rem",
            padding: "1rem",
            overflowY: "auto",
            height: "calc(100vh - 100px)",
          }}
        >
          {loadingPlaylists ? (
            <p style={{ color: "white" }}>Playlists laden...</p>
          ) : playlists.length > 0 ? (
            playlists.map((playlist) => (
              // .map() maakt een nieuwe array van JSX-elementen.
              // playlist is hier 1 object uit de playlists array.
              <PlaylistItem
                key={playlist.id}
                playlist={playlist} // het playlist object wordt doorgegeven aan PlaylistItem
                navigate={navigate}
              />
            ))
          ) : (
            <p style={{ color: "black" }}>Geen playlists gevonden</p>
          )}
        </div>
      </div>
    </div>
  );
}
