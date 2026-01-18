import axios from "axios";

const api = axios.create({
    baseURL: "/api",
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor untuk menangani error response
api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Bisa tambahkan logic handle 401 (Unauthorized) di sini jika perlu
        return Promise.reject(error);
    }
);

export const loginAuth = async (email, password) => {
    const response = await api.post("/auth/login", { email, password });
    return response.data;
};

export const getDashboardData = async () => {
    const response = await api.get("/dashboard/overview");
    return response.data;
};

export default api;
