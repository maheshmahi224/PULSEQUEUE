import DashboardLayout from "@/components/DashboardLayout";
import PatientCard from "@/components/PatientCard";
import PriorityBadge from "@/components/PriorityBadge";
import VitalsCard from "@/components/VitalsCard";
import PredictionCard from "@/components/PredictionCard";
import { mockPatients, Patient } from "@/data/mockData";
import { useState } from "react";
import { Search, Filter, Phone, AlertTriangle, Check, X, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "@/hooks/use-toast";

const DoctorDashboard = () => {
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState<string>("all");
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [view, setView] = useState<"queue" | "table">("queue");

  const filtered = mockPatients
    .filter((p) => filterPriority === "all" || p.predictions.priority === filterPriority)
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.symptoms.some((s) => s.toLowerCase().includes(search.toLowerCase())))
    .sort((a, b) => b.riskScore - a.riskScore);

  const highPriority = filtered.filter((p) => p.predictions.priority === "HIGH");
  const medPriority = filtered.filter((p) => p.predictions.priority === "MEDIUM");
  const lowPriority = filtered.filter((p) => p.predictions.priority === "LOW");

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Patient Queue</h1>
            <p className="text-sm text-muted-foreground mt-1">{mockPatients.length} patients in queue</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search patients..."
                className="input-healthcare pl-9 w-56"
              />
            </div>
            <div className="flex items-center bg-secondary rounded-lg p-0.5">
              {["all", "HIGH", "MEDIUM", "LOW"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilterPriority(f)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all ${
                    filterPriority === f ? "bg-primary text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  {f === "all" ? "All" : f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Queue Section */}
          <div className={`flex-1 space-y-6 ${selectedPatient ? "hidden lg:block" : ""}`}>
            {view === "queue" ? (
              <>
                {highPriority.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-3 h-3 rounded-full bg-destructive animate-pulse-glow" />
                      <h2 className="text-sm font-semibold text-foreground">HIGH PRIORITY</h2>
                      <span className="text-xs text-muted-foreground">({highPriority.length})</span>
                    </div>
                    <div className="grid gap-3">{highPriority.map((p) => <PatientCard key={p.id} patient={p} onClick={() => setSelectedPatient(p)} />)}</div>
                  </div>
                )}
                {medPriority.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-3 h-3 rounded-full bg-priority-medium" />
                      <h2 className="text-sm font-semibold text-foreground">MEDIUM PRIORITY</h2>
                      <span className="text-xs text-muted-foreground">({medPriority.length})</span>
                    </div>
                    <div className="grid gap-3">{medPriority.map((p) => <PatientCard key={p.id} patient={p} onClick={() => setSelectedPatient(p)} />)}</div>
                  </div>
                )}
                {lowPriority.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <span className="w-3 h-3 rounded-full bg-priority-low" />
                      <h2 className="text-sm font-semibold text-foreground">LOW PRIORITY</h2>
                      <span className="text-xs text-muted-foreground">({lowPriority.length})</span>
                    </div>
                    <div className="grid gap-3">{lowPriority.map((p) => <PatientCard key={p.id} patient={p} onClick={() => setSelectedPatient(p)} />)}</div>
                  </div>
                )}
              </>
            ) : null}
          </div>

          {/* Patient Detail Panel */}
          <AnimatePresence>
            {selectedPatient && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="w-full lg:w-[420px] flex-shrink-0 space-y-4 overflow-y-auto max-h-[calc(100vh-120px)]"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-foreground">Patient Details</h2>
                  <button onClick={() => setSelectedPatient(null)} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-secondary">
                    <X className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>

                {/* Profile */}
                <div className="glass-card p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-bold text-primary">{selectedPatient.name.charAt(0)}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{selectedPatient.name}</h3>
                      <p className="text-xs text-muted-foreground">{selectedPatient.age}y · {selectedPatient.gender} · {selectedPatient.id}</p>
                    </div>
                    <PriorityBadge priority={selectedPatient.predictions.priority} glow />
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedPatient.symptoms.map((s) => (
                      <span key={s} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{s}</span>
                    ))}
                  </div>
                </div>

                {/* Vitals */}
                <div className="glass-card p-4">
                  <h3 className="font-semibold text-foreground mb-3 text-sm">Vitals</h3>
                  <VitalsCard vitals={selectedPatient.vitals} />
                </div>

                {/* Prediction */}
                <PredictionCard predictions={selectedPatient.predictions} />

                {/* Doctor Notes */}
                {selectedPatient.doctorNotes.length > 0 && (
                  <div className="glass-card p-4">
                    <h3 className="font-semibold text-foreground mb-3 text-sm">Notes Timeline</h3>
                    <div className="space-y-2">
                      {selectedPatient.doctorNotes.map((n, i) => (
                        <div key={i} className="flex gap-2 relative">
                          <div className="flex flex-col items-center">
                            <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                            {i < selectedPatient.doctorNotes.length - 1 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                          </div>
                          <div className="pb-3">
                            <p className="text-xs text-foreground">{n.text}</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">{n.doctor} · {new Date(n.timestamp).toLocaleTimeString()}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="glass-card p-4 space-y-2">
                  <h3 className="font-semibold text-foreground text-sm mb-2">Actions</h3>
                  <select className="input-healthcare w-full text-sm">
                    <option>Change Priority...</option>
                    <option>HIGH</option><option>MEDIUM</option><option>LOW</option>
                  </select>
                  <textarea placeholder="Add notes..." className="input-healthcare w-full h-20 resize-none text-sm" />
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => toast({ title: "Emergency Flagged", description: `${selectedPatient.name} marked as emergency` })} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-destructive text-destructive-foreground text-xs font-medium">
                      <AlertTriangle className="w-3.5 h-3.5" /> Emergency
                    </button>
                    <button onClick={() => toast({ title: "Calling Patient" })} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-primary text-primary-foreground text-xs font-medium">
                      <Phone className="w-3.5 h-3.5" /> Call
                    </button>
                    <button onClick={() => toast({ title: "Prediction Approved" })} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-priority-low/10 text-priority-low text-xs font-medium border border-priority-low/20">
                      <Check className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button onClick={() => toast({ title: "Prediction Rejected" })} className="flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-secondary text-secondary-foreground text-xs font-medium">
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DoctorDashboard;
