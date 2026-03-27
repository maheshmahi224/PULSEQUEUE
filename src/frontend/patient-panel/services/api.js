/**
 * Patient Panel — API Service
 *
 * All HTTP calls originating from the patient-panel go through this module.
 */

import { API_BASE_URL } from "@/frontend/shared/utils/constants";

// ─── Token Management ────────────────────────────────────────────────────────
export const getPatientToken = () => localStorage.getItem("patient_token");
export const setPatientToken = (token) => localStorage.setItem("patient_token", token);
export const removePatientToken = () => localStorage.removeItem("patient_token");

// ─── Generic fetch wrapper ────────────────────────────────────────────────────
async function apiRequest(path, options = {}) {
  const token = getPatientToken();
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
      removePatientToken();
      window.location.href = "/login";
    }
    const error = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(error.detail ?? "API error");
  }
  return res.json();
}

// ─── Auth endpoints ───────────────────────────────────────────────────────────
export const loginPatient = (email, password) =>
  apiRequest("/auth/login/patient", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });

export const registerPatient = (data) =>
  apiRequest("/auth/register/patient", {
    method: "POST",
    body: JSON.stringify(data),
  });

// ─── Symptom submission ───────────────────────────────────────────────────────
export const submitSymptoms = (payload) =>
  apiRequest("/submit-symptoms", {
    method: "POST",
    body: JSON.stringify(payload),
  });

export const extractSymptomsFromText = (text) =>
  apiRequest("/ai/extract-symptoms", {
    method: "POST",
    body: JSON.stringify({ text }),
  });

// ─── Patient data ─────────────────────────────────────────────────────────────
export const getPatient = (id) =>
  apiRequest(`/patient/${id}`);

export const getQueue = () =>
  apiRequest("/queue");
