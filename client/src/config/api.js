// import axios from "axios";

// export const api = axios.create({
//     baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:3000",
//     headers: {
//         "content-Type": "application/json",
//     }
// })

// //add token to request if exist

// api.interceptors.request.use((config)=>{
//     const token = localStorage.getItem("token")
//     if(token){
//         config.headers.Authorization = `Bearer ${token}`
//     }
//     return config;
// })

// //logout if token is expired

// api.interceptors.request.use(
//     (response)=> response,
//     (error)=>{
//         if(error.response?.status === 401){
//             const currentPath = window.location.pathname;
//             if(currentPath !== "/login"){
//                 localStorage.removeItem("token");
//                 localStorage.removeItem("user");
//                 window.location.href = "/login";
//             }
//         }
//         return Promise.reject(error);
//     }
// )




import axios from "axios";

export const api = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL || "http://localhost:3000",
    headers: {
        "Content-Type": "application/json",
    },
});

// Add token to every request if it exists
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Handle API response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            console.error("Unauthorized: Token may be invalid or expired");
        }

        return Promise.reject(error);
    }
);
