import DashboardLayout from "@/components/DashboardLayout";
import { mockPatients } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Area, AreaChart } from "recharts";
import { motion } from "framer-motion";
import { Users, AlertTriangle, Activity, Shield, TrendingUp } from "lucide-react";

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

  const trendData = [
    { time: "8 AM", patients: 2 },
    { time: "9 AM", patients: 5 },
    { time: "10 AM", patients: 8 },
    { time: "11 AM", patients: 6 },
    { time: "12 PM", patients: 10 },
    { time: "1 PM", patients: 7 },
    { time: "2 PM", patients: mockPatients.length },
  ];

  const stats = [
    { label: "Total Patients", value: mockPatients.length, icon: Users, color: "text-primary", bg: "bg-primary/10" },
    { label: "High Risk", value: high, icon: AlertTriangle, color: "text-destructive", bg: "bg-destructive/10" },
    { label: "Medium Risk", value: med, icon: Activity, color: "text-priority-medium", bg: "bg-priority-medium/10" },
    { label: "Low Risk", value: low, icon: Shield, color: "text-priority-low", bg: "bg-priority-low/10" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 16, scale: 0.95 },
    show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-sm text-muted-foreground mt-1">Real-time triage performance overview</p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 my-6"
        >
          {stats.map((s) => (
            <motion.div key={s.label} variants={itemVariants} whileHover={{ y: -4 }} className="stat-card shimmer">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">{s.label}</span>
                <div className={`w-8 h-8 rounded-lg ${s.bg} flex items-center justify-center`}>
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                </div>
              </div>
              <motion.p
                className={`text-3xl font-bold ${s.color}`}
                initial={{ scale: 0.5 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                {s.value}
              </motion.p>
            </motion.div>
          ))}
        </motion.div>

        {/* Patient Trend */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-5 mb-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-primary" />
            <h3 className="font-semibold text-foreground">Patient Trend Today</h3>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorPatients" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(214, 100%, 52%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(214, 100%, 52%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" tick={{ fontSize: 11, fill: "hsl(215, 15%, 50%)" }} />
              <YAxis tick={{ fontSize: 11, fill: "hsl(215, 15%, 50%)" }} />
              <Tooltip
                contentStyle={{
                  background: "hsl(0, 0%, 100%)",
                  border: "1px solid hsl(214, 20%, 92%)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area type="monotone" dataKey="patients" stroke="hsl(214, 100%, 52%)" fill="url(#colorPatients)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="glass-card p-5">
            <h3 className="font-semibold text-foreground mb-4">Risk Score by Patient</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={barData}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="hsl(214, 100%, 52%)" />
                    <stop offset="100%" stopColor="hsl(250, 80%, 60%)" />
                  </linearGradient>
                </defs>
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
                <Bar dataKey="risk" fill="url(#barGradient)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5 }} className="glass-card p-5">
            <h3 className="font-semibold text-foreground mb-4">Priority Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" label={({ name, value }) => `${name}: ${value}`} strokeWidth={2} stroke="hsl(0, 0%, 100%)">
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
