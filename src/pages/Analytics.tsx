import DashboardLayout from "@/components/DashboardLayout";
import { mockPatients } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { motion } from "framer-motion";
import { Users, AlertTriangle, Activity, Shield } from "lucide-react";

const Analytics = () => {
  const high = mockPatients.filter((p) => p.predictions.priority === "HIGH").length;
  const med = mockPatients.filter((p) => p.predictions.priority === "MEDIUM").length;
  const low = mockPatients.filter((p) => p.predictions.priority === "LOW").length;

  const pieData = [
    { name: "High", value: high, color: "hsl(4, 90%, 58%)" },
    { name: "Medium", value: med, color: "hsl(36, 100%, 52%)" },
    { name: "Low", value: low, color: "hsl(142, 70%, 49%)" },
  ];

  const barData = mockPatients.map((p) => ({
    name: p.name.split(" ")[0],
    risk: p.riskScore,
  }));

  const stats = [
    { label: "Total Patients", value: mockPatients.length, icon: Users, color: "text-primary" },
    { label: "High Risk", value: high, icon: AlertTriangle, color: "text-destructive" },
    { label: "Medium Risk", value: med, icon: Activity, color: "text-priority-medium" },
    { label: "Low Risk", value: low, icon: Shield, color: "text-priority-low" },
  ];

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold text-foreground mb-6">Analytics</h1>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="stat-card">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">{s.label}</span>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className={`text-3xl font-bold ${s.color}`}>{s.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="glass-card p-5">
            <h3 className="font-semibold text-foreground mb-4">Risk Score by Patient</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "hsl(215, 15%, 50%)" }} />
                <YAxis tick={{ fontSize: 12, fill: "hsl(215, 15%, 50%)" }} />
                <Tooltip
                  contentStyle={{
                    background: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(214, 20%, 92%)",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="risk" fill="hsl(214, 100%, 52%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass-card p-5">
            <h3 className="font-semibold text-foreground mb-4">Priority Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                  {pieData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
