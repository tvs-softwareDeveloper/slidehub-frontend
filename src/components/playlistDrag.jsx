import { useEffect, useRef } from "react";
import { draggable } from "@atlaskit/pragmatic-drag-and-drop/element/adapter";

export default function PlaylistItem({ playlist, navigate }) {
  const ref = useRef(null);// useRef om het DOMelement vast te houden

  useEffect(() => {
    if (ref.current) {
      draggable({// maakt het DOM element draggable
        element: ref.current,
        getInitialData: () => ({
          type: "PLAYLIST",
          playlistId: playlist.id,
        }),
      });
    }
  }, [playlist.id]);

  return (
    <div
      ref={ref} // linkt DOMelement aan ref
      style={{
        backgroundColor: "rgba(255,255,255,0.25)",
        padding: "1rem",
        borderRadius: "0.5rem",
        textAlign: "center",
        color: "black",
        boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
        cursor: "pointer",
        transition: "transform 0.2s ease, background-color 0.2s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
      onClick={() => navigate(`/playlists/edit/${playlist.id}`)}
    >
      {playlist.name}
      <br />
      {playlist.description}
    </div>
  );
}
