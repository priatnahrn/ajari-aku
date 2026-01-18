import axios from "axios";

const API_URL = "http://localhost:5000/api";

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true,
});

export const getTryouts = async () => {
    // Fetch packages with type=TRYOUT
    const response = await api.get("/exercises?type=TRYOUT");
    return response.data;
};
