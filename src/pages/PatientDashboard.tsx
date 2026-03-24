import DashboardLayout from "@/components/DashboardLayout";
import { currentPatient } from "@/data/mockData";
import PriorityBadge from "@/components/PriorityBadge";
import { Activity, Clock, FileText, Hash, TrendingUp, Heart } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { label: "Total Reports", value: "3", icon: FileText, color: "text-primary", bg: "bg-primary/10" },
  { label: "Current Priority", value: currentPatient.predictions.priority, icon: Activity, color: "priority-high", bg: "bg-destructive/10", isBadge: true },
  { label: "Last Prediction", value: currentPatient.predictions.diseases[0].name, icon: TrendingUp, color: "text-primary", bg: "bg-primary/10", subtitle: `${currentPatient.predictions.diseases[0].probability}% confidence` },
  { label: "Queue Position", value: `#${currentPatient.queuePosition}`, icon: Hash, color: "text-primary", bg: "bg-primary/10" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

const PatientDashboard = () => {
  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl font-bold text-foreground">
            Welcome back, <span className="gradient-text">Robert</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-1">Here's your health triage overview</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
        >
          {stats.map((s) => (
            <motion.div
              key={s.label}
              variants={itemVariants}
              whileHover={{ y: -4 }}
              className="stat-card shimmer"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs text-muted-foreground font-medium">{s.label}</span>
                <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center`}>
                  <s.icon className={`w-4 h-4 ${s.color === "priority-high" ? "text-destructive" : s.color}`} />
                </div>
              </div>
              {s.isBadge ? (
                <PriorityBadge priority={currentPatient.predictions.priority} size="lg" glow />
              ) : (
                <motion.p
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className={`text-2xl font-bold ${s.color}`}
                >
                  {s.value}
                </motion.p>
              )}
              {s.subtitle && <p className="text-[11px] text-muted-foreground mt-1">{s.subtitle}</p>}
            </motion.div>
          ))}
        </motion.div>

        {/* Estimated Wait Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 mb-6 gradient-border"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <h2 className="section-title">Queue Status</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Position</p>
              <motion.p
                className="text-4xl font-bold gradient-text"
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                #{currentPatient.queuePosition}
              </motion.p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Estimated Wait</p>
              <p className="text-4xl font-bold text-primary">{currentPatient.estimatedWait} min</p>
              <div className="mt-2 w-full h-2 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: "35%" }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="progress-bar h-full"
                />
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Status</p>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <motion.span
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-2 h-2 rounded-full gradient-bg"
                />
                Waiting
              </span>
            </div>
          </div>
        </motion.div>

        {/* Vitals Summary */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 mb-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center">
              <Heart className="w-4 h-4 text-destructive" />
            </div>
            <h2 className="section-title">Latest Vitals</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: "Blood Pressure", value: `${currentPatient.vitals.bp.systolic}/${currentPatient.vitals.bp.diastolic}`, unit: "mmHg", warn: currentPatient.vitals.bp.systolic > 140 },
              { label: "Heart Rate", value: currentPatient.vitals.pulse, unit: "bpm", warn: false },
              { label: "Temperature", value: currentPatient.vitals.temperature, unit: "°F", warn: false },
              { label: "Oxygen", value: currentPatient.vitals.oxygenLevel, unit: "%", warn: currentPatient.vitals.oxygenLevel < 95 },
            ].map((v, i) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className={`p-3 rounded-lg border transition-all ${v.warn ? "border-destructive/30 bg-destructive/5" : "border-border bg-secondary/30"}`}
              >
                <p className="text-[11px] text-muted-foreground">{v.label}</p>
                <p className={`text-xl font-bold mt-1 ${v.warn ? "text-destructive" : "text-foreground"}`}>
                  {v.value}
                  <span className="text-xs font-normal text-muted-foreground ml-1">{v.unit}</span>
                </p>
              </motion.div>
            ))}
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
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + i * 0.1 }}
                whileHover={{ x: 4 }}
                className="flex gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors cursor-default"
              >
                <div className="w-2 h-2 rounded-full gradient-bg mt-1.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-foreground">{note.text}</p>
                  <p className="text-[11px] text-muted-foreground mt-1">{note.doctor} · {new Date(note.timestamp).toLocaleTimeString()}</p>
                </div>
              </motion.div>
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
