// ─────────────────────────────────────────────────────────────────────────────
// PulseQueue — Shared Constants
// ─────────────────────────────────────────────────────────────────────────────

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export const PRIORITY = {
  HIGH: "HIGH",
  MEDIUM: "MEDIUM",
  LOW: "LOW",
} as const;

export type Priority = (typeof PRIORITY)[keyof typeof PRIORITY];

export const PATIENT_STATUS = {
  WAITING: "waiting",
  IN_PROGRESS: "in-progress",
  COMPLETED: "completed",
  EMERGENCY: "emergency",
} as const;

export type PatientStatus = (typeof PATIENT_STATUS)[keyof typeof PATIENT_STATUS];

export const ROUTES = {
  // Patient
  PATIENT_DASHBOARD: "/",
  REPORT_SYMPTOMS: "/report-symptoms",
  PREDICTION_RESULT: "/prediction-result",
  QUEUE_STATUS: "/queue-status",
  MY_REPORTS: "/my-reports",
  DOCTOR_NOTES: "/doctor-notes",
  SETTINGS: "/settings",
  // Doctor
  DOCTOR_DASHBOARD: "/",
  HIGH_PRIORITY: "/high-priority",
  ALL_PATIENTS: "/all-patients",
  ANALYTICS: "/analytics",
  REPORTS: "/reports",
} as const;

export const APP_NAME = "PulseQueue";
export const APP_TAGLINE = "AI-Powered Emergency Triage";
