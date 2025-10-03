// src/api.js
import axios from "axios";

const API_URL =
  import.meta.env.MODE === "development"
    ? "http://127.0.0.1:8000" // local dev
    : "https://notes-app-backend-54zl.onrender.com"; // render backend

// Helper to add token
function authHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// --- Auth ---
export async function registerUser(username, password) {
  return axios.post(`${API_URL}/users/`, { username, password });
}

export async function loginUser(username, password) {
  const formData = new URLSearchParams();
  formData.append("username", username);
  formData.append("password", password);

  return axios.post(`${API_URL}/login`, formData, {
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
  });
}

// --- Notes ---
export async function fetchNotes() {
  return axios.get(`${API_URL}/notes/`, { headers: authHeaders() });
}

export async function createNote(note) {
  return axios.post(`${API_URL}/notes/`, note, { headers: authHeaders() });
}

export async function updateNote(id, note) {
  return axios.put(`${API_URL}/notes/${id}`, note, { headers: authHeaders() });
}

export async function deleteNote(id) {
  return axios.delete(`${API_URL}/notes/${id}`, { headers: authHeaders() });
}
