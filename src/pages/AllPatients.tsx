import DashboardLayout from "@/components/DashboardLayout";
import PriorityBadge from "@/components/PriorityBadge";
import { mockPatients } from "@/data/mockData";
import { Search } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const AllPatients = () => {
  const [search, setSearch] = useState("");
  const filtered = mockPatients.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.symptoms.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-foreground">All Patients</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search..." className="input-healthcare pl-9 w-56" />
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Patient", "Age", "Symptoms", "Prediction", "Risk", "Priority", "Status"].map((h) => (
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors">
                    <td className="px-4 py-3">
                      <p className="font-medium text-foreground">{p.name}</p>
                      <p className="text-[11px] text-muted-foreground">{p.id}</p>
                    </td>
                    <td className="px-4 py-3 text-foreground">{p.age}</td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">{p.symptoms.slice(0, 2).map((s) => <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">{s}</span>)}</div>
                    </td>
                    <td className="px-4 py-3 text-foreground text-xs">{p.predictions.diseases[0].name}</td>
                    <td className="px-4 py-3 font-bold text-primary">{p.riskScore}%</td>
                    <td className="px-4 py-3"><PriorityBadge priority={p.predictions.priority} size="sm" /></td>
                    <td className="px-4 py-3">
                      <span className="text-xs capitalize text-muted-foreground">{p.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
};

export default AllPatients;
