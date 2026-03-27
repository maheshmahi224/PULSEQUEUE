/**
 * Doctor Panel — Queue Service
 *
 * Business logic for managing and sorting the patient triage queue.
 */

import { getQueue, updatePriority } from "./doctorApi";

const PRIORITY_ORDER = { HIGH: 0, MEDIUM: 1, LOW: 2 };

/**
 * Fetches and sorts the queue by: priority → riskScore (desc) → queuePosition
 */
export const loadSortedQueue = async () => {
  const queue = await getQueue();
  return sortQueue(queue);
};

/**
 * Pure sort function — priority first, then risk score, then queue position.
 * Used for both real API data and mock data.
 */
export const sortQueue = (patients) =>
  [...patients].sort((a, b) => {
    const pDiff =
      PRIORITY_ORDER[a.predictions.priority] - PRIORITY_ORDER[b.predictions.priority];
    if (pDiff !== 0) return pDiff;
    const rDiff = b.riskScore - a.riskScore;
    if (rDiff !== 0) return rDiff;
    return a.queuePosition - b.queuePosition;
  });

/**
 * Doctor override: change a patient's priority in the queue.
 * Returns the updated queue.
 */
export const overridePriority = async (patientId, priority, reason) => {
  await updatePriority(patientId, priority, reason);
  return loadSortedQueue(); // refresh
};

/**
 * Splits a sorted queue into priority buckets.
 */
export const bucketByPriority = (patients) => ({
  HIGH: patients.filter((p) => p.predictions.priority === "HIGH"),
  MEDIUM: patients.filter((p) => p.predictions.priority === "MEDIUM"),
  LOW: patients.filter((p) => p.predictions.priority === "LOW"),
});

/**
 * Queue statistics for the doctor dashboard header.
 */
export const queueStats = (patients) => ({
  total: patients.length,
  high: patients.filter((p) => p.predictions.priority === "HIGH").length,
  medium: patients.filter((p) => p.predictions.priority === "MEDIUM").length,
  low: patients.filter((p) => p.predictions.priority === "LOW").length,
  waiting: patients.filter((p) => p.status === "waiting").length,
  emergency: patients.filter((p) => p.status === "emergency").length,
});
