import DashboardLayout from "@/components/DashboardLayout";
import { currentPatient, mockPatients } from "@/data/mockData";
import PriorityBadge from "@/components/PriorityBadge";
import { Clock, Users } from "lucide-react";
import { motion } from "framer-motion";

const QueueStatus = () => {
  const sorted = [...mockPatients].sort((a, b) => a.queuePosition - b.queuePosition);

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-6">Queue Status</h1>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-5 h-5 text-primary" />
            <h2 className="section-title">Your Position</h2>
          </div>
          <div className="flex items-center gap-8">
            <div>
              <p className="text-5xl font-bold text-primary">#{currentPatient.queuePosition}</p>
              <p className="text-xs text-muted-foreground mt-1">of {mockPatients.length} patients</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-foreground">{currentPatient.estimatedWait}m</p>
              <p className="text-xs text-muted-foreground mt-1">estimated wait</p>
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
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`glass-card p-4 flex items-center gap-4 ${isMe ? "ring-2 ring-primary" : ""}`}
              >
                <span className="text-lg font-bold text-muted-foreground w-8">#{p.queuePosition}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm">
                    {isMe ? "You (Robert Kim)" : p.name}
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
