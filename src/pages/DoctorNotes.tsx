import DashboardLayout from "@/components/DashboardLayout";
import { currentPatient } from "@/data/mockData";
import { MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const DoctorNotes = () => {
  const allNotes = [
    ...currentPatient.doctorNotes,
    { text: "Initial triage assessment completed. Patient stable.", timestamp: "2026-03-24T07:50:00Z", doctor: "Dr. Michael Ross" },
  ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-6">Doctor Notes</h1>

        <div className="space-y-0">
          {allNotes.map((n, i) => (
            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-4 h-4 text-primary" />
                </div>
                {i < allNotes.length - 1 && <div className="w-0.5 flex-1 bg-border my-1" />}
              </div>
              <div className="glass-card p-4 mb-3 flex-1">
                <p className="text-sm text-foreground">{n.text}</p>
                <p className="text-[11px] text-muted-foreground mt-2">{n.doctor} · {new Date(n.timestamp).toLocaleString()}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorNotes;
