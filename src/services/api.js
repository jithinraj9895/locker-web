// src/services/api.js
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5268/api";

export const api = axios.create({
    baseURL: API_BASE,
    headers: { "Content-Type": "application/json" },
    timeout: 10000,
});

export async function getVault(vaultId) {
    try {
        const res = await api.get(`/vault/${vaultId}`);
        return res.data; // { encryptedData, updatedAt }
    } catch (err) {
        throw new Error(err?.response?.data?.message || "Failed to fetch vault");
    }
}

export async function getLatestVault(pageNo, limit) {
    try {
        const res = await api.get("/vault/top", {
            params: {
                pageNo,
                limit
            }
        });
        return res.data;
    } catch (err) {
        throw new Error(err?.response?.data?.message || "Failed to fetch vault");
    }
}

export async function saveVault(vaultId, encryptedData) {
    try {
        return await api.post("/vault", { vaultId, encryptedData });
    } catch (err) {
        throw new Error(err?.response?.data?.message || "Failed to save vault");
    }
}

export async function updateVault(vaultId, encryptedData) {
    try {
        return await api.post("/vault/update", { vaultId, encryptedData });
    } catch (err) {
        throw new Error(err?.response?.data?.message || "Failed to update vault");
    }
}


