import { Patient } from "@/data/mockData";
import PriorityBadge from "./PriorityBadge";
import { Clock, User } from "lucide-react";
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
      className="glass-card p-4 cursor-pointer hover:shadow-lg transition-all duration-300 group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h4 className="font-semibold text-foreground truncate">{patient.name}</h4>
            <p className="text-xs text-muted-foreground">
              {patient.age}y · {patient.gender} · {patient.id}
            </p>
          </div>
        </div>
        <PriorityBadge priority={patient.predictions.priority} glow />
      </div>

      {!compact && (
        <>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {patient.symptoms.slice(0, 3).map((s) => (
              <span key={s} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">
                {s}
              </span>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              Wait: {patient.estimatedWait} min
            </span>
            <span>Risk: {patient.riskScore}%</span>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default PatientCard;
