import api from "../api";

export const refreshAccessToken = () => api.post("/users/refresh-token");
