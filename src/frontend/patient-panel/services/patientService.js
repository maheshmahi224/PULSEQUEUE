/**
 * Patient Panel — Patient Service
 *
 * Higher-level functions used by patient-panel pages and components.
 * Wraps the raw API calls with application-specific logic.
 */

import { getPatient, getQueue, submitSymptoms } from "./api";

export const CURRENT_PATIENT_ID = "P-1003"; // Robert Kim (demo default)

/**
 * Loads the currently logged-in patient's profile.
 */
export const loadCurrentPatient = () => getPatient(CURRENT_PATIENT_ID);

/**
 * Loads the full queue sorted by queue position.
 */
export const loadQueue = async () => {
  const queue = await getQueue();
  return queue.sort((a, b) => a.queuePosition - b.queuePosition);
};

/**
 * Builds a full SymptomPayload from the form state and submits it.
 * Returns the prediction result.
 */
export const submitPatientSymptoms = async (formData) => {
  const payload = {
    patientId: CURRENT_PATIENT_ID,
    ...formData,
  };
  return submitSymptoms(payload);
};

/**
 * Returns user-friendly wait-time message.
 */
export const formatWaitTime = (minutes) => {
  if (minutes === 0) return "Next up";
  if (minutes < 5) return "< 5 min";
  return `~${minutes} min`;
};
