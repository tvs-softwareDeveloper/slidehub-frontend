import global from "../css/Global.module.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "primereact/button";
import { ConfirmDialog, confirmDialog } from "primereact/confirmdialog";
import { getAllPlaylists, deletePlaylist } from "../services/PlaylistService";
import { RiDeleteBin5Line } from "react-icons/ri";

export default function OverviewPlaylists() {
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(() => {
    fetchPlaylists();
  }, []);
  const fetchPlaylists = async () => {
    try {
      setLoading(true);
      const data = await getAllPlaylists();
      console.log("Received playlists data:", data);
      setPlaylists(data.playlists || data);
    } catch (error) {
      console.error("Error fetching Playlists data:", error);
    } finally {
      setLoading(false);
    }
  };
  const confirmDelete = (playlist) => {
    confirmDialog({
      message: "Weet je zeker dat je deze playlist wilt verwijderen?",
      header: "Bevestig verwijderen",
      icon: "pi pi-exclamation-triangle",
      acceptLabel: "Ja",
      rejectLabel: "Nee",
      accept: () => deletePlaylistHandler(playlist),
    });
  };
  const deletePlaylistHandler = async (playlist) => {
    try {
      await deletePlaylist(playlist.id);
      setPlaylists(playlists.filter((item) => item.id !== playlist.id));
    } catch (error) {
      console.error("Error deleting Playlist:", error);
    }
  };
  const navigateToCreate = () => {
    navigate("/playlists/create");
  };
  const navigateToEdit = (playlistId) => {
    navigate(`/playlists/edit/${playlistId}`);
  };
  const renderPlaylistCard = (playlist) => (
    <div key={playlist.id} className={global.card}>
      <div className={global.cardHeader}>
        <h2>{playlist.name}</h2>
        <div className={global.cardActions}>
          <Button
            icon="pi pi-pencil"
            className={`${global.iconButton} ${global.editButton}`}
            title="Bewerk playlist"
            onClick={() => navigateToEdit(playlist.id)}
          />
          <Button
            className={`${global.iconButton} ${global.deleteButton}`}
            title="Verwijder playlist"
            onClick={() => confirmDelete(playlist)}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <RiDeleteBin5Line size={20} color="black" />
            </span>
          </Button>
        </div>
      </div>
      <div className={global.cardContent}>
        <div className={global.cardProperty}>
          <span className={global.propertyValue}>
            {playlist.description || <em>Geen beschrijving</em>}
          </span>
        </div>
      </div>
      <div className={global.cardFooter}>
        <Button
          label="Bewerk Playlist"
          icon="pi pi-list"
          className={global.addButton}
          onClick={() => navigateToEdit(playlist.id)}
        />
      </div>
    </div>
  );
  return (
    <div className={global.pageContainer}>
      <ConfirmDialog />
      <div className={global.headerContainer || "headerContainer"}>
        <h1 className={global.header}>Playlists</h1>
        <Button
          label="Nieuwe Playlist"
          icon="pi pi-plus"
          className={global.addButton}
          iconPos="left"
          onClick={navigateToCreate}
        />
      </div>
      {loading ? (
        <div className={global.loadingContainer}>
          <i className="pi pi-spin pi-spinner" style={{ fontSize: "2rem" }}></i>
          <p>Gegevens laden...</p>
        </div>
      ) : (
        <div className={global.cardGrid}>
          {playlists.length > 0 ? (
            playlists.map(renderPlaylistCard)
          ) : (
            <div className={global.emptyState}>
              <i className="pi pi-info-circle" style={{ fontSize: "2rem" }}></i>
              <p>Geen playlists gevonden</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
