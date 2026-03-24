import DashboardLayout from "@/components/DashboardLayout";
import { currentPatient } from "@/data/mockData";
import PriorityBadge from "@/components/PriorityBadge";
import { FileText } from "lucide-react";
import { motion } from "framer-motion";

const MyReports = () => {
  const reports = [
    { id: "R-001", date: "2026-03-24", disease: currentPatient.predictions.diseases[0].name, priority: currentPatient.predictions.priority, confidence: currentPatient.predictions.confidence },
    { id: "R-002", date: "2026-03-20", disease: "Gastritis", priority: "LOW" as const, confidence: 72 },
    { id: "R-003", date: "2026-03-15", disease: "Viral Fever", priority: "LOW" as const, confidence: 88 },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-6">My Reports</h1>
        <div className="space-y-3">
          {reports.map((r, i) => (
            <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="glass-card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{r.disease}</p>
                <p className="text-xs text-muted-foreground">{r.id} · {r.date} · {r.confidence}% confidence</p>
              </div>
              <PriorityBadge priority={r.priority} />
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default MyReports;
