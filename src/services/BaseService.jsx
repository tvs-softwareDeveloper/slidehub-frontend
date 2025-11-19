import axios from "axios";
// const getBaseUrl = () => "http://192.168.1.152:8080/back_end_war_exploded/";
const getBaseUrl = () => "http://localhost:8080/back_end_war_exploded/";
const siteID = localStorage.getItem("siteID");
export const baseService = axios.create({
    baseURL: getBaseUrl(),
    headers: {
        "Content-Type": "application/json",
        accept: "application/json",
        "site-id": siteID,
    },
});

export default baseService;