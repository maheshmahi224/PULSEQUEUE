import DashboardLayout from "@/components/DashboardLayout";
import { currentPatient, mockPatients } from "@/data/mockData";
import PriorityBadge from "@/components/PriorityBadge";
import { Clock, Users, Zap } from "lucide-react";
import { motion } from "framer-motion";

const QueueStatus = () => {
  const sorted = [...mockPatients].sort((a, b) => a.queuePosition - b.queuePosition);

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-bold text-foreground mb-6"
        >
          Queue Status
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-6 mb-6 gradient-border"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <Users className="w-4 h-4 text-primary" />
            </div>
            <h2 className="section-title">Your Position</h2>
          </div>
          <div className="flex items-center gap-8">
            <div>
              <motion.p
                className="text-5xl font-bold gradient-text"
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                #{currentPatient.queuePosition}
              </motion.p>
              <p className="text-xs text-muted-foreground mt-1">of {mockPatients.length} patients</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{currentPatient.estimatedWait}m</p>
              <p className="text-xs text-muted-foreground mt-1">estimated wait</p>
              <div className="mt-2 w-24 h-1.5 rounded-full bg-secondary overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(currentPatient.queuePosition / mockPatients.length) * 100}%` }}
                  transition={{ duration: 1.2, ease: "easeOut" }}
                  className="progress-bar h-full"
                />
              </div>
            </div>
            <PriorityBadge priority={currentPatient.predictions.priority} size="lg" glow />
          </div>
        </motion.div>

        <div className="space-y-2">
          {sorted.map((p, i) => {
            const isMe = p.id === currentPatient.id;
            return (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06, type: "spring", stiffness: 300, damping: 25 }}
                whileHover={{ scale: 1.01, x: 4 }}
                className={`glass-card p-4 flex items-center gap-4 relative overflow-hidden ${isMe ? "ring-2 ring-primary" : ""}`}
              >
                {isMe && (
                  <motion.div
                    className="absolute inset-0 bg-primary/[0.03]"
                    animate={{ opacity: [0.03, 0.06, 0.03] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                )}
                <motion.span
                  className="text-lg font-bold text-muted-foreground w-8 relative z-10"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.06 + 0.2, type: "spring" }}
                >
                  #{p.queuePosition}
                </motion.span>
                <div className="flex-1 min-w-0 relative z-10">
                  <p className={`font-medium text-sm ${isMe ? "text-primary font-semibold" : "text-foreground"}`}>
                    {isMe ? (
                      <span className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5" /> You (Robert Kim)
                      </span>
                    ) : p.name}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{p.symptoms.join(", ")}</p>
                </div>
                <PriorityBadge priority={p.predictions.priority} size="sm" />
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {p.estimatedWait}m
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default QueueStatus;
