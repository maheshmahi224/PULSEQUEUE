import { Patient } from "@/data/mockData";
import PriorityBadge from "./PriorityBadge";
import { Clock, User, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface PatientCardProps {
  patient: Patient;
  onClick?: () => void;
  compact?: boolean;
}

const PatientCard = ({ patient, onClick, compact = false }: PatientCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
      className="glass-card p-4 cursor-pointer group relative overflow-hidden"
      onClick={onClick}
    >
      {/* Priority accent line */}
      <div
        className={`absolute top-0 left-0 w-full h-[2px] transition-all duration-300 group-hover:h-[3px] ${
          patient.predictions.priority === "HIGH"
            ? "bg-destructive"
            : patient.predictions.priority === "MEDIUM"
            ? "bg-priority-medium"
            : "bg-priority-low"
        }`}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <motion.div
            whileHover={{ scale: 1.1 }}
            className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 ring-2 ring-primary/10 group-hover:ring-primary/30 transition-all"
          >
            <User className="w-5 h-5 text-primary" />
          </motion.div>
          <div className="min-w-0">
            <h4 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">{patient.name}</h4>
            <p className="text-xs text-muted-foreground">
              {patient.age}y · {patient.gender} · {patient.id}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <PriorityBadge priority={patient.predictions.priority} glow />
          <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
        </div>
      </div>

      {!compact && (
        <>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {patient.symptoms.slice(0, 3).map((s) => (
              <span key={s} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground group-hover:bg-primary/5 group-hover:text-primary transition-colors">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Wait: {patient.estimatedWait} min
            </span>
            <div className="flex items-center gap-2">
              <span>Risk: {patient.riskScore}%</span>
              <div className="w-16 h-1.5 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${patient.riskScore}%` }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className={`h-full rounded-full ${
                    patient.riskScore > 70
                      ? "bg-destructive"
                      : patient.riskScore > 40
                      ? "bg-priority-medium"
                      : "bg-priority-low"
                  }`}
                />
              </div>
            </div>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default PatientCard;
