import DashboardLayout from "@/components/DashboardLayout";
import { currentPatient } from "@/data/mockData";
import PriorityBadge from "@/components/PriorityBadge";
import { Activity, Clock, FileText, Hash } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { label: "Total Reports", value: "3", icon: FileText, color: "text-primary" },
  { label: "Current Priority", value: currentPatient.predictions.priority, icon: Activity, color: "priority-high", isBadge: true },
  { label: "Last Prediction", value: currentPatient.predictions.diseases[0].name, icon: Activity, color: "text-primary", subtitle: `${currentPatient.predictions.diseases[0].probability}% confidence` },
  { label: "Queue Position", value: `#${currentPatient.queuePosition}`, icon: Hash, color: "text-primary" },
];

const PatientDashboard = () => {
  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Welcome back, Robert</h1>
          <p className="text-sm text-muted-foreground mt-1">Here's your health triage overview</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="stat-card"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
                <s.icon className="w-4 h-4 text-muted-foreground" />
              </div>
              {s.isBadge ? (
                <PriorityBadge priority={currentPatient.predictions.priority} size="lg" glow />
              ) : (
                <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              )}
              {s.subtitle && <p className="text-[11px] text-muted-foreground mt-1">{s.subtitle}</p>}
            </motion.div>
          ))}
        </div>

        {/* Estimated Wait Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <Clock className="w-5 h-5 text-primary" />
            <h2 className="section-title">Queue Status</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Position</p>
              <p className="text-3xl font-bold text-foreground">#{currentPatient.queuePosition}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Estimated Wait</p>
              <p className="text-3xl font-bold text-primary">{currentPatient.estimatedWait} min</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
                Waiting
              </span>
            </div>
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h2 className="section-title mb-4">Recent Activity</h2>
          <div className="space-y-3">
            {currentPatient.doctorNotes.length > 0 ? currentPatient.doctorNotes.map((note, i) => (
              <div key={i} className="flex gap-3 p-3 rounded-lg bg-secondary/50">
                <div className="w-2 h-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-foreground">{note.text}</p>
                  <p className="text-[11px] text-muted-foreground mt-1">{note.doctor} · {new Date(note.timestamp).toLocaleTimeString()}</p>
                </div>
              </div>
            )) : (
              <p className="text-sm text-muted-foreground">No recent activity</p>
            )}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default PatientDashboard;
