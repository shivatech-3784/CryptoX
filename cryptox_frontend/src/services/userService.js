// services/userService.js
import api from "../api";

// Signup
export const signupUser = (data) => api.post("/users/create", data);

// Login
export const loginUser = (data) => api.post("/users/login", data);

// Logout
export const logoutUser = () => api.post("/users/logout");

// Get User Details
export const getCurrentUser = ()=> api.get("/users/current-user");

// Refresh Token (optional — auto refresh can be handled via interceptor)
export const refreshAccessToken = () => api.post("/users/refresh-Token");

// Update Password
export const updatePassword = (data) => api.put("/users/update-password", data);

// Update Details (like fullname, mob, etc.)
export const updateUserDetails = (data) => api.put("/users/update-details", data);
