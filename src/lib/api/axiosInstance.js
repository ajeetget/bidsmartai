import axios from "axios";
import { API_BASE_URL } from "../config/api";
import { getToken } from "./auth";

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: { "Content-Type": "application/json",},
    timeout: 15000, // 15 seconds
});

// REQUEST INTERCEPTOR // Attach token automatically
// axiosInstance.interceptors.request.use(
//     (config) => {
//         const token = getToken();
//         if (token) {
//             config.headers.Authorization =  `Bearer ${token}`;
//         }
//         return config;
//     },
//     (error) => Promise.reject(error)
// );


axiosInstance.interceptors.request.use(
    (config) => {
        const token = getToken();       
        const isAuthRoute =
            config.url.includes("/auth/login") || config.url.includes("/auth/signup");
        if (token && !isAuthRoute) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR // Handle expired session

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (
            error.response &&
            error.response.status === 401
        ) {
            localStorage.removeItem("token");
           // window.location.replace("/admin");
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;
