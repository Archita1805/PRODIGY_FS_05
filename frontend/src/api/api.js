import axios from "axios";

// Base API instance (ye backend se connect karega)
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL + "/api",
});

// Har request me token add karna
API.interceptors.request.use((req) => {
  if (localStorage.getItem("token")) {
    req.headers.Authorization = `Bearer ${localStorage.getItem("token")}`;
  }
  return req;
});

// Post create karne ke liye function
export const createPost = (postData) => API.post("/posts", postData);

// Login/Register ke liye function
export const loginUser = (formData) => API.post("/auth/login", formData);
export const registerUser = (formData) => API.post("/auth/register", formData);

// Posts aur Notifications fetch karne ke liye function
export const fetchPosts = () => API.get("/posts");
export const fetchNotifications = () => API.get("/notifications");
export const getMyPosts = () => API.get("/posts");


// Default export
export default API;
