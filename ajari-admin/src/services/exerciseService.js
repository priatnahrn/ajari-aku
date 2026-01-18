import api from "./api";

export const getPackages = async (params) => {
    const { data } = await api.get("/exercises", { params });
    return data;
};

export const getPackageById = async (id) => {
    const { data } = await api.get(`/exercises/${id}`);
    return data;
};

export const createPackage = async (packageData) => {
    const { data } = await api.post("/exercises", packageData);
    return data;
};

export const updatePackage = async (id, packageData) => {
    const { data } = await api.put(`/exercises/${id}`, packageData);
    return data;
};

export const deletePackage = async (id) => {
    const { data } = await api.delete(`/exercises/${id}`);
    return data;
};
