/**
 * Doctor Panel — API Service
 *
 * All HTTP calls originating from the doctor-panel go through this module.
 */

import { API_BASE_URL } from "@/frontend/shared/utils/constants";

export const getDoctorToken = () => localStorage.getItem("doctor_token");
export const setDoctorToken = (token) => localStorage.setItem("doctor_token", token);
export const removeDoctorToken = () => localStorage.removeItem("doctor_token");

async function apiRequest(path, options = {}) {
  const token = getDoctorToken();
  const headers = { 
    "Content-Type": "application/json", 
    ...options.headers 
  };
  
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });
  
  if (!res.ok) {
    if (res.status === 401) {
      removeDoctorToken();
      window.location.href = "/login";
    }
    const error = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(error.detail ?? "API error");
  }
  return res.json();
}

// ─── Auth ────────────────────────────────────────────────────────────────────
export const loginDoctor = (email, password) =>
  apiRequest("/auth/login/doctor", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

// ─── Queue & Patients ────────────────────────────────────────────────────────
export const getQueue = () => apiRequest("/queue");
export const getPatient = (id) => apiRequest(`/patient/${id}`);
export const updatePriority = (patientId, priority, reason = "") =>
  apiRequest("/doctor/update-priority", {
    method: "POST",
    body: JSON.stringify({ patientId, priority, reason }),
  });
export const addDoctorNote = (patientId, noteText, doctorName) =>
  apiRequest("/doctor/add-notes", {
    method: "POST",
    body: JSON.stringify({ patientId, noteText, doctorName }),
  });
export const getAnalytics = () => apiRequest("/analytics");
