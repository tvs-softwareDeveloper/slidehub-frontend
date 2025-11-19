import baseService from "./Baseservice";
import {useNavigate} from "react-router-dom";

export const MakeUser = (username, email, password, role, educationId) => {
    return new Promise((resolve, reject) => {
        const dataToSend = {
            userDto: {
                username,
                email,
                password,
                role,
                educationId,
            },
        };

        console.log("Sending POST data:", dataToSend);

        baseService
            .post('create-user', dataToSend, { withCredentials: true })
            .then(function (response) {
                resolve(response);
            })
            .catch(function (error) {
                reject(error);
            });
    });
};

export const GetAllUsers = () => new Promise((resolve, reject) => {
    baseService.get("get-user", { withCredentials: true })
        .then(resolve)
        .catch(reject);
});

export const AuthenticateUser = (username, password) => new Promise((resolve, reject) => {
    const dataToSend = { username, password };

    baseService.post("authenticate-user", dataToSend, { withCredentials: true })
        .then(response => {
            if (response.data && response.data.success === true) {
                resolve(true);
            } else {
                reject(new Error("Authentication failed"));
            }
        })
        .catch(reject);
});

export const GetCurrentUserDetails = () => new Promise((resolve, reject) => {
    baseService.get("get-current-user", { withCredentials: true })
    .then(response => {
        const data = response?.data;
        if (data) {
            resolve(data);
        } else {
            reject(new Error("Gebruiker niet gevonden in response"));
        }
    })
    .catch(error => {
        reject(error);
    });
});

export const LoginUser = (username, password) => new Promise((resolve, reject) => {
    AuthenticateUser(username, password)
        .then(() => {
            return GetCurrentUserDetails();
        })
        .then((userDetails) => {
            resolve(userDetails);
        })
        .catch((error) => {
            reject(error);
        });
});

export const UpdateUser = (user) => new Promise((resolve, reject) => {
    const dataToSend = { user: user };
    console.log("Sending POST data:", dataToSend);
    baseService.put("edit-user", dataToSend).then((response) => {
        resolve(response);
    }).catch((error) => reject(error));
});

export const LogoutUser = () => new Promise((resolve, reject) => {
    baseService.post("logout-user", {}, { withCredentials: true })
        .then(() => {
            resolve();
        })
        .catch(reject);
    sessionStorage.clear();
});
