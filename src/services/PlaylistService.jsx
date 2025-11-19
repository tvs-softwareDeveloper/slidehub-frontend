import { baseService } from "./BaseService";

export function getAllPlaylists() {
  return new Promise((resolve, reject) => {
    baseService
      .get("/getPlaylists", { withCredentials: true })
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        console.error("Error in getAllPlaylists:", error);
        reject(error);
      });
  });
}

export function createPlaylist(playlistData) {
  const { slides, ...playlistInfo } = playlistData;
  return new Promise((resolve, reject) => {
    baseService
      .post("/createPlaylist", {
        playlist: playlistInfo,
        slides: slides,
      }, { withCredentials: true })
      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        console.error("Error in createPlaylist:", error);
        reject(error);
      });
  });
}

export function editPlaylist(playlistId, playlistData) {
  const { slides, ...playlistInfo } = playlistData;
  return new Promise((resolve, reject) => {
    baseService
      .put(`/editPlaylist`, {
        playlistId: playlistId,
        playlist: playlistInfo,
        slides: slides,
      })
      .then((response) => resolve(response.data))
      .catch((error) => reject(error));
  });
}

export function deletePlaylist(playlistId) {
  return new Promise((resolve, reject) => {
      baseService.delete('deletePlaylist', { data: { playlistId } })

      .then((response) => {
        resolve(response.data);
      })
      .catch((error) => {
        console.error("Error in deletePlaylist:", error);
        reject(error);
      });
  });
}

