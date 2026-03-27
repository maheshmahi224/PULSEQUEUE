import DashboardLayout from "@/components/DashboardLayout";
import PatientCard from "@/components/PatientCard";
import PriorityBadge from "@/components/PriorityBadge";
import VitalsCard from "@/components/VitalsCard";
import PredictionCard from "@/components/PredictionCard";
import { useState, useEffect } from "react";
import { Search, Phone, AlertTriangle, Check, X, MessageSquare, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "@/hooks/use-toast";
import { getQueue, getPatient } from "@/frontend/doctor-panel/services/doctorApi";

const DoctorDashboard = () => {
  const [queue, setQueue] = useState([]);
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [view] = useState<"queue" | "table">("queue");

  useEffect(() => {
    const fetchQueue = async () => {
      try {
        const data = await getQueue();
        // Backend returns { total, high, medium, low, entries: [...] }
        setQueue(data.entries || []);
      } catch (err) {
        toast({ title: "Live Queue Error", description: err.message, variant: "destructive" });
      }
    };
    fetchQueue();
    // Auto-refresh every 10 seconds
    const interval = setInterval(fetchQueue, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSelectPatient = async (p: any) => {
    // Show skeleton/loading or set sparse patient immediately
    const id = p.patient_id || p._id || p.id;
    if (!id) return;
    setLoadingDetails(true);
    setSelectedPatient(p); // Set partial data immediately for snap UI
    try {
      const fullProfile = await getPatient(id);
      setSelectedPatient(fullProfile); // Upgrade to full profile (vitals, etc)
    } catch (err) {
      toast({ title: "Failed to load patient", description: err.message, variant: "destructive" });
    } finally {
      setLoadingDetails(false);
    }
  };

  const filtered = queue
    .filter((p) => filterPriority === "all" || (p.priority || p.predictions?.priority) === filterPriority)
    .filter((p) => p.name?.toLowerCase().includes(search.toLowerCase()) || p.symptoms?.some((s: string) => s.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => (b.risk_score || b.riskScore || b.predictions?.risk_score || 0) - (a.risk_score || a.riskScore || a.predictions?.risk_score || 0));

  const highPriority = filtered.filter((p) => (p.priority || p.predictions?.priority) === "HIGH");
  const medPriority = filtered.filter((p) => (p.priority || p.predictions?.priority) === "MEDIUM");
  const lowPriority = filtered.filter((p) => (p.priority || p.predictions?.priority) === "LOW");

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold text-foreground">Patient Queue</h1>
            <p className="text-sm text-muted-foreground mt-1">
              <span className="gradient-text font-semibold">{queue.length}</span> patients in queue
            </p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="flex items-center gap-2">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patients..."
                className="input-healthcare pl-9 w-56"
              />
            </div>
            <div className="flex items-center bg-secondary rounded-lg p-0.5 relative">
              {["all", "HIGH", "MEDIUM", "LOW"].map((f) => (
                <motion.button
                  key={f}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFilterPriority(f)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all relative z-10 ${
                    filterPriority === f ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {filterPriority === f && (
                    <motion.div
                      layoutId="filter-bg"
                      className="absolute inset-0 gradient-bg rounded-md"
                      style={{ zIndex: -1 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  {f === "all" ? "All" : f}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="flex gap-6">
          <div className={`flex-1 space-y-6 ${selectedPatient ? "hidden lg:block" : ""}`}>
            {view === "queue" ? (
              <>
                {[
                  { items: highPriority, label: "HIGH PRIORITY", dotClass: "bg-destructive", animate: true },
                  { items: medPriority, label: "MEDIUM PRIORITY", dotClass: "bg-priority-medium", animate: false },
                  { items: lowPriority, label: "LOW PRIORITY", dotClass: "bg-priority-low", animate: false },
                ].map(({ items, label, dotClass, animate }) =>
                  items.length > 0 ? (
                    <motion.div key={label} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <div className="flex items-center gap-2 mb-3">
                        <motion.span
                          className={`w-3 h-3 rounded-full ${dotClass}`}
                          animate={animate ? { scale: [1, 1.3, 1] } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                        <h2 className="text-sm font-semibold text-foreground">{label}</h2>
                        <span className="text-xs px-2 py-0.5 rounded-full bg-secondary text-muted-foreground">{items.length}</span>
                      </div>
                      <div className="grid gap-3">
                        {items.map((p) => (
                          <PatientCard key={p.patient_id || p.id} patient={p} onClick={() => handleSelectPatient(p)} />
                        ))}
                      </div>
                    </motion.div>
                  ) : null
                )}
                {filtered.length === 0 && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-16 text-center col-span-full">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">Queue is Quiet</h3>
                    <p className="text-sm text-muted-foreground">No patients in the queue yet. When patients submit symptoms, they will appear here in real-time.</p>
                  </motion.div>
                )}
              </>
            ) : null}
          </div>

          <AnimatePresence>
            {selectedPatient && (
              <motion.div
                initial={{ opacity: 0, x: 30, scale: 0.98 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 30, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className="w-full lg:w-[420px] flex-shrink-0 space-y-4 overflow-y-auto max-h-[calc(100vh-120px)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    <h2 className="font-semibold text-foreground">Patient Details</h2>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedPatient(null)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary transition-colors"
                  >
                    <X className="w-4 h-4 text-muted-foreground" />
                  </motion.button>
                </div>

                <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="glass-card p-4 gradient-border">
                  <div className="flex items-center gap-3 mb-3">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-12 h-12 rounded-full gradient-bg flex items-center justify-center shadow-lg"
                    >
                      <span className="text-lg font-bold text-primary-foreground">{selectedPatient.name.charAt(0)}</span>
                    </motion.div>
                    <div>
                      <h3 className="font-semibold text-foreground">{selectedPatient.name}</h3>
                      <p className="text-xs text-muted-foreground">{selectedPatient.age}y · {selectedPatient.gender} · {selectedPatient.id}</p>
                    </div>
                    <PriorityBadge priority={selectedPatient.priority || selectedPatient.predictions?.priority || "LOW"} glow />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPatient.symptoms?.map((s, i) => (
                      <motion.span
                        key={s}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15 + i * 0.04 }}
                        className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground"
                      >
                        {s}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="glass-card p-4">
                  <h3 className="font-semibold text-foreground mb-3 text-sm">Vitals</h3>
                  {loadingDetails ? (
                     <div className="h-20 flex items-center justify-center text-xs text-muted-foreground animate-pulse">Loading secure vitals...</div>
                  ) : selectedPatient.vitals ? (
                     <VitalsCard vitals={selectedPatient.vitals} />
                  ) : (
                     <div className="text-xs text-muted-foreground">No vitals recorded.</div>
                  )}
                </motion.div>

                <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }}>
                 {loadingDetails ? (
                    <div className="glass-card p-6 flex flex-col items-center justify-center text-xs text-muted-foreground animate-pulse h-32">Retrieving AI Analysis...</div>
                 ) : selectedPatient.predictions ? (
                    <PredictionCard predictions={{...selectedPatient.predictions, riskScore: selectedPatient.predictions?.risk_score || selectedPatient.risk_score}} />
                 ) : (
                    <div className="glass-card p-6 text-xs text-muted-foreground text-center">Prediction pending.</div>
                 )}
                </motion.div>

                {(selectedPatient.doctorNotes || []).length > 0 && (
                  <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.4 }} className="glass-card p-4">
                    <h3 className="font-semibold text-foreground mb-3 text-sm">Notes Timeline</h3>
                    <div className="space-y-2">
                      {selectedPatient.doctorNotes.map((n, i) => (
                        <motion.div
                          key={i}
                          initial={{ x: -8, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.45 + i * 0.08 }}
                          className="flex gap-2 relative"
                        >
                          <div className="flex flex-col items-center">
                            <div className="w-2 h-2 rounded-full gradient-bg mt-1.5" />
                            {i < selectedPatient.doctorNotes.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                          </div>
                          <div className="pb-3">
                            <p className="text-xs text-foreground">{n.text}</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{n.doctor} · {new Date(n.timestamp).toLocaleTimeString()}</p>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                )}

                <motion.div initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground text-sm mb-2">Actions</h3>
                  <select className="input-healthcare w-full text-sm">
                    <option>Change Priority...</option>
                    <option>HIGH</option><option>MEDIUM</option><option>LOW</option>
                  </select>
                  <textarea placeholder="Add notes..." className="input-healthcare w-full h-20 resize-none text-sm" />
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: "Emergency", icon: AlertTriangle, cls: "bg-destructive text-destructive-foreground hover:bg-destructive/90", action: () => toast({ title: "Emergency Flagged", description: `${selectedPatient.name} marked as emergency` }) },
                      { label: "Call", icon: Phone, cls: "gradient-bg text-primary-foreground hover:opacity-90", action: () => toast({ title: "Calling Patient" }) },
                      { label: "Approve", icon: Check, cls: "bg-priority-low/10 text-priority-low border border-priority-low/20 hover:bg-priority-low/20", action: () => toast({ title: "Prediction Approved" }) },
                      { label: "Reject", icon: X, cls: "bg-secondary text-secondary-foreground hover:bg-accent", action: () => toast({ title: "Prediction Rejected" }) },
                    ].map((btn) => (
                      <motion.button
                        key={btn.label}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={btn.action}
                        className={`flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${btn.cls}`}
                      >
                        <btn.icon className="w-3.5 h-3.5" /> {btn.label}
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
