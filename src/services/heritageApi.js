import axios from "axios";

const BASE = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: (BASE + "/api/v1").replace(/\/$/, ""),
  timeout: 15000,
});

export const getTimeline = async () => (await api.get("/timeline")).data.data;
export const getPlaces = async () => (await api.get("/places")).data.data;

// The admin token is kept in memory, not persisted in localStorage.
// Supply it after authenticating with the project's login flow.

const getStoredToken = () =>
  localStorage.getItem("token") || sessionStorage.getItem("token");

let adminToken = getStoredToken() || "";

const adminConfig = () => {
  if (!adminToken) {
    throw new Error("Admin token is not set. Please authenticate first.");
  }
  return { headers: { Authorization: `Bearer ${adminToken}` } };
};

export const getAdminTimeline = async () =>
  (await api.get("/timeline/admin", adminConfig())).data.data;
export const addMilestone = async (data) =>
  (await api.post("/timeline/admin", data, adminConfig())).data.data;
export const updateMilestone = async (id, data) =>
  (await api.patch(`/timeline/admin/${id}`, data, adminConfig())).data.data;
export const deleteMilestone = async (id) =>
  (await api.delete(`/timeline/admin/${id}`, adminConfig())).data.data;
export const reorderMilestones = async (ids) =>
  (await api.patch("/timeline/admin/reorder", { ids }, adminConfig())).data
    .data;
export const getAdminPlaces = async () =>
  (await api.get("/places/admin", adminConfig())).data.data;
export const addPlace = async (data) =>
  (await api.post("/places/admin", data, adminConfig())).data.data;
export const updatePlace = async (id, data) =>
  (await api.patch(`/places/admin/${id}`, data, adminConfig())).data.data;
export const archivePlace = async (id) =>
  (await api.delete(`/places/admin/${id}`, adminConfig())).data.data;
export const getApiError = (error) =>
  error.response?.data?.message || error.message || "Request failed";
