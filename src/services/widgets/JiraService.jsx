import baseService from "../Baseservice";

export const GetJiraLeaderboard = () => new Promise((resolve, reject) => {
    baseService
        .get("jiraLeaderboard", { withCredentials: true })
        .then((response) => resolve(response))
        .catch((error) => reject(error));
});
