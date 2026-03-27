/**
 * Patient Panel — QueueCard
 *
 * Displays a single patient's position in the live triage queue.
 */
import { motion } from "framer-motion";
import { Clock, Zap } from "lucide-react";
import PriorityBadge from "./PriorityBadge";

const QueueCard = ({ patient, isCurrentUser = false, index = 0 }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay: index * 0.06, type: "spring", stiffness: 300, damping: 25 }}
    whileHover={{ scale: 1.01, x: 4 }}
    className={`glass-card p-4 flex items-center gap-4 relative overflow-hidden ${
      isCurrentUser ? "ring-2 ring-primary" : ""
    }`}
  >
    {isCurrentUser && (
      <motion.div
        className="absolute inset-0 bg-primary/[0.03]"
        animate={{ opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    )}

    <span className="text-lg font-bold text-muted-foreground w-8 relative z-10">
      #{patient.queuePosition}
    </span>

    <div className="flex-1 min-w-0 relative z-10">
      <p className={`font-medium text-sm ${isCurrentUser ? "text-primary font-semibold" : "text-foreground"}`}>
        {isCurrentUser ? (
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5" /> You ({patient.name})
          </span>
        ) : (
          patient.name
        )}
      </p>
      <p className="text-xs text-muted-foreground truncate">
        {patient.symptoms?.join(", ")}
      </p>
    </div>

    <PriorityBadge priority={patient.predictions?.priority ?? "LOW"} size="sm" />

    <div className="flex items-center gap-1 text-xs text-muted-foreground">
      <Clock className="w-3 h-3" />
      {patient.estimatedWait}m
    </div>
  </motion.div>
);

export default QueueCard;
