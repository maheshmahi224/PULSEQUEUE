import DashboardLayout from "@/components/DashboardLayout";
import { mockPatients } from "@/data/mockData";
import { FileBarChart } from "lucide-react";
import { motion } from "framer-motion";
import PriorityBadge from "@/components/PriorityBadge";

const Reports = () => {
  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <FileBarChart className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Reports</h1>
        </div>

        <div className="space-y-3">
          {mockPatients.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="glass-card p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                <FileBarChart className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-foreground text-sm">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.predictions.diseases[0].name} · {p.predictions.confidence}% confidence · {new Date(p.submittedAt).toLocaleDateString()}</p>
              </div>
              <PriorityBadge priority={p.predictions.priority} size="sm" />
              <span className="text-xs font-bold text-primary">{p.riskScore}%</span>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Reports;
