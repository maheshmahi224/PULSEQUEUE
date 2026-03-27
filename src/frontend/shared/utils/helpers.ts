import { Priority } from "./constants";

// ─── Date helpers ─────────────────────────────────────────────────────────────
export const formatTime = (iso: string) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });

// ─── Risk / Priority helpers ──────────────────────────────────────────────────
export const getRiskColor = (score: number): string => {
  if (score > 70) return "text-destructive";
  if (score > 40) return "text-priority-medium";
  return "text-priority-low";
};

export const getRiskBg = (score: number): string => {
  if (score > 70) return "bg-destructive";
  if (score > 40) return "bg-priority-medium";
  return "bg-priority-low";
};

export const priorityOrder: Record<Priority, number> = {
  HIGH: 0,
  MEDIUM: 1,
  LOW: 2,
};

export const sortByPriority = <T extends { predictions: { priority: Priority }; riskScore: number }>(
  items: T[]
): T[] =>
  [...items].sort(
    (a, b) =>
      priorityOrder[a.predictions.priority] - priorityOrder[b.predictions.priority] ||
      b.riskScore - a.riskScore
  );

// ─── String helpers ───────────────────────────────────────────────────────────
export const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

export const truncate = (str: string, n = 50) =>
  str.length > n ? str.slice(0, n - 1) + "…" : str;
