import DashboardLayout from "@/components/DashboardLayout";
import PatientCard from "@/components/PatientCard";
import { mockPatients } from "@/data/mockData";
import { AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

const HighPriority = () => {
  const highPatients = mockPatients.filter((p) => p.predictions.priority === "HIGH");

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-destructive" />
          <h1 className="text-2xl font-bold text-foreground">High Priority Patients</h1>
          <span className="px-2 py-0.5 rounded-full bg-destructive/10 text-destructive text-xs font-bold">{highPatients.length}</span>
        </div>

        <div className="space-y-3">
          {highPatients.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <PatientCard patient={p} />
            </motion.div>
          ))}
          {highPatients.length === 0 && (
            <div className="glass-card p-8 text-center">
              <p className="text-muted-foreground">No high priority patients currently</p>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default HighPriority;
