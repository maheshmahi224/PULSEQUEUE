import { Priority } from "@/data/mockData";
import { cn } from "@/lib/utils";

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
    <span
      className={cn(
        "inline-flex items-center font-semibold rounded-full uppercase tracking-wider",
        sizeClasses[size],
        priorityClass[priority],
        glow && glowClass[priority]
      )}
    >
      {priority}
    </span>
  );
};

export default PriorityBadge;
