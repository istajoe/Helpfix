// src/api.ts
import axios from "axios";

// ---------------- TYPES ----------------
export interface RegisterData {
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface UserData {
  id: string;
  firstname: string;
  lastname: string;
  email: string;
  role: string;
}

export interface VendorData {
  id: string;
  name: string;
  service: string;
  phone?: string;
  location?: string;
  rating?: number;
}

// ---------------- AXIOS INSTANCE ----------------
const API_BASE_URL = "http://127.0.0.1:8000";

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
});

// Attach token to all requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers!["Authorization"] = `Bearer ${token}`;
  return config;
});

// ---------------- AUTH API ----------------
export const authApi = {
  register: async (data: RegisterData) => {
    const response = await api.post("/auth/register", data);
    return response.data;
  },

  login: async (data: LoginData) => {
    const response = await api.post("/auth/login", data);
    if (response.data.access_token) {
      localStorage.setItem("token", response.data.access_token);
    }
    return response.data;
  },

  logout: () => {
    localStorage.removeItem("token");
  },

  getProfile: async (): Promise<UserData> => {
    const res = await api.get("/auth/me"); // <-- use /me
    return res.data;
  },
};

// ---------------- VENDOR API ----------------
export const vendorApi = {
  getAllVendors: async (): Promise<VendorData[]> => {
    const response = await api.get("/vendors/");
    return response.data;
  },

  getVendorById: async (id: string): Promise<VendorData> => {
    const response = await api.get(`/vendors/${id}`);
    return response.data;
  },

  createVendor: async (data: VendorData): Promise<VendorData> => {
    const response = await api.post("/vendors/", data);
    return response.data;
  },

  updateVendor: async (id: string, data: VendorData): Promise<VendorData> => {
    const response = await api.put(`/vendors/${id}`, data);
    return response.data;
  },

  deleteVendor: async (id: string): Promise<{ success: boolean }> => {
    const response = await api.delete(`/vendors/${id}`);
    return response.data;
  },
};

export default api;
