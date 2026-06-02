import axios from "axios";

// Empty baseURL = same origin; Vite dev server proxies /api -> Flask :5000
const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 15000,
});

export async function fetchProfile() {
  const { data } = await api.get("/api/profile");
  return data;
}

export async function fetchProjects() {
  const { data } = await api.get("/api/projects");
  return data;
}

export async function fetchQualifications() {
  const { data } = await api.get("/api/qualifications");
  return data;
}

export async function fetchExperience() {
  const { data } = await api.get("/api/experience");
  return data;
}

export async function submitContact(payload) {
  const { data } = await api.post("/api/contact", payload);
  return data;
}

export async function login(password) {
  const { data } = await api.post("/api/login", { password });
  return data;
}

export async function fetchAllData() {
  const { data } = await api.get("/api/data");
  return data;
}

export async function updateAllData(payload, token) {
  const headers = token ? { Authorization: `Bearer ${token}` } : {};
  const { data } = await api.put("/api/data", payload, { headers });
  return data;
}
