import baseService from "./Baseservice";


export const MakeScreen = (name, description, code, slides, playlistId = null) => {
    return new Promise((resolve, reject) => {
        // Alleen naar create-screen sturen
        const dataToSend = {
            screen: {
                name: name,
                description: description,
                connectionCode: code
            },
            slides: slides // altijd slides meesturen
        };

        baseService
            .post('create-screen', dataToSend, { withCredentials: true })
            .then(function (response) {
                console.log("✅ Screen succesvol aangemaakt:", response);
                resolve(response);
            })
            .catch(function (error) {
                console.error("⚠️ Fout bij aanmaken van screen:", error);
                reject(error);
            });
    });
};

export function updateScreenPlaylist(screenId, playlistId) {
  return baseService.put("/update-screen-playlist", {
    screenId,
    playlistId
  }, { withCredentials: true });
}

export const GetAllScreens = () => new Promise((resolve, reject) => {
    baseService.get("get-screens", { withCredentials: true }).then((response) => {
        resolve(response);
    }).catch((error) => reject(error));
});

export const UpdateScreen = async (id, name, description, slides) => {
    try {
        const requestBody = { 
            screen: { id, name, description }, 
            slides: slides 
        };

        console.log("Sending update request:", requestBody);

        const response = await baseService.put('/edit-screen', requestBody);
        return response.data;
    } catch (error) {
        console.error("Error updating Screen:", error);
        throw error;
    }
};


export const DeleteScreen = (screenId) => baseService.delete(`delete-screen`, { withCredentials: true, data: { screenId } })
