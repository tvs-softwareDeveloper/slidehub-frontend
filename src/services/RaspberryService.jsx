import baseService from "./Baseservice";
export const getAllPis = () => {
    return new Promise((resolve, reject) => {
        baseService
            .get('/getAllPis', { withCredentials: true })
            .then(response => {
                console.log("Fetched Raspberry Pi data:", response.data);
                resolve(response.data.raspberries.map(item => ({
                    id: item.id,
                    name: item.name,
                    connectionCode: item.connectionCode,
                    screen: item.screen ? item.screen.name : null
                })));
            })
            .catch(error => {
                console.error("Error fetching Raspberry Pi data:", error);
                reject(error);
            });
    });
};
export const deletePi = async (id) => {
    try {
        const response = await baseService.delete(`/deletePi`, {
            data: { id: id }
        });
        return response.data;
    } catch (error) {
        console.error("Error deleting Raspberry Pi:", error);
        throw error;
    }
};
export const editPi = async (id, raspberryName) => {
    try {
        const requestBody = {
            id: id,
            raspberryName
        };
        const response = await baseService.put(`/editPi`, requestBody);
        return response.data;
    } catch (error) {
        console.error("Error updating Raspberry Pi:", error);
        throw error;
    }
};

export const unlinkPiFromScreen = async (id) => {
    try {
        const requestBody = {
            id: id
        };
        const response = await baseService.put(`/unlink-screen-from-pi`, requestBody);
        return response.data;
    } catch (error) {
        console.error("Error unlinking Raspberry Pi from screen:", error);
        throw error;
    }
};
export const getAllScreensForPi = () => {
    return new Promise((resolve, reject) => {
        baseService
            .get('/get-screens-for-raspberry', { withCredentials: true })
            .then(response => {
                console.log("Fetched Screen data:", response.data);
                if (response.data.rightScreens) {
                    resolve(response.data.rightScreens);
                } else if (Array.isArray(response.data)) {
                    resolve(response.data);
                } else {
                    console.warn("Unexpected response format:", response.data);
                    resolve([]);
                }
            })
            .catch(error => {
                console.error("Error fetching Screen data:", error);
                reject(error);
            });
    });
};
export const linkPiToScreen = async (piId, screenId) => {
    try {
        const requestBody = {
            raspberryId: piId,
            screenId: screenId
        };
        const response = await baseService.put(`/link-screen-to-pi`, requestBody);
        return response.data;
    } catch (error) {
        console.error("Error linking Raspberry Pi to screen:", error);
        throw error;
    }
};