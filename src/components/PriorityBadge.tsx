import { Priority } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface PriorityBadgeProps {
  priority: Priority;
  size?: "sm" | "md" | "lg";
  glow?: boolean;
}

const PriorityBadge = ({ priority, size = "md", glow = false }: PriorityBadgeProps) => {
  const sizeClasses = {
    sm: "px-2 py-0.5 text-[10px]",
    md: "px-3 py-1 text-xs",
    lg: "px-4 py-1.5 text-sm",
  };

  const priorityClass = {
    HIGH: "priority-badge-high",
    MEDIUM: "priority-badge-medium",
    LOW: "priority-badge-low",
  };

  const glowClass = {
    HIGH: "glow-high",
    MEDIUM: "glow-medium",
    LOW: "glow-low",
  };

  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      className={cn(
        "inline-flex items-center font-semibold rounded-full uppercase tracking-wider relative",
        sizeClasses[size],
        priorityClass[priority],
        glow && glowClass[priority]
      )}
    >
      {priority === "HIGH" && (
        <span className="w-1.5 h-1.5 rounded-full bg-destructive mr-1.5 animate-pulse" />
      )}
      {priority}
    </motion.span>
  );
};

export default PriorityBadge;
