/**
 * Patient Panel — Connected Report Symptoms Page
 * Highly Structured & Premium Medical Design
 */
import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Upload, X, Send, AlertTriangle, UserCircle2, Mic, Activity, FileText, ClipboardList, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

import SymptomForm from "../components/SymptomForm";
import { submitSymptoms } from "../services/api";

const medicalHistoryOptions = ["Diabetes", "Hypertension", "Heart Disease", "Asthma", "Kidney Disease"];

const CardSection = ({ title, icon: Icon, children, color = "blue", number }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: number * 0.08, type: "spring", stiffness: 300, damping: 25 }}
    className="bg-card/60 backdrop-blur-md rounded-2xl shadow-sm border border-border overflow-hidden"
  >
    <div className={`px-5 py-4 border-b border-border/50 bg-${color}-500/5 dark:bg-${color}-500/10 flex items-center gap-3`}>
      <div className={`w-8 h-8 rounded-xl bg-${color}-500/10 flex items-center justify-center text-${color}-600 dark:text-${color}-400`}>
        <Icon className="w-4 h-4" />
      </div>
      <h3 className="font-semibold text-foreground text-sm tracking-wide uppercase">{title}</h3>
    </div>
    <div className="p-5 sm:p-7">
      {children}
    </div>
  </motion.div>
);

const ReportSymptoms = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Payload states
  const [patientProfile, setPatientProfile] = useState({ name: "Jane Patient", age: 45, gender: "Female", phone: "+1 555-0199" });
  const [symptomData, setSymptomData] = useState({ symptoms: [], symptomsText: "", painLevel: 5, duration: "Today" });
  const [vitals, setVitals] = useState({ bp_systolic: 120, bp_diastolic: 80, blood_sugar: 90, temperature: 98.6, pulse: 75, oxygen_level: 98 });
  const [medHistory, setMedHistory] = useState([]);
  const [lifestyle, setLifestyle] = useState({ smoking: false, alcohol: false });
  const [emergency, setEmergency] = useState({ chest_pain: false, breathing_difficulty: false, loss_of_consciousness: false, sudden_weakness: false });

  const toggleHistory = (h) => setMedHistory((prev) => prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]);

  const handleSubmit = async () => {
    setLoading(true);
    setError("");

    const payload = {
      patient_id: localStorage.getItem("patient_id") || "P-UNKNOWN",
      name: patientProfile.name,
      age: Number(patientProfile.age),
      gender: patientProfile.gender,
      phone: patientProfile.phone,
      symptoms: symptomData.symptoms,
      symptoms_text: symptomData.symptomsText,
      pain_level: symptomData.painLevel,
      duration: symptomData.duration,
      vitals: vitals,
      medical_history: medHistory,
      lifestyle: lifestyle,
      emergency_flags: emergency
    };

    try {
      const result = await submitSymptoms(payload);
      toast({ title: "AI Triage Complete", description: "You have been successfully placed in the queue." });
      navigate("/queue-status", { state: { prediction: result } });
    } catch (err) {
      setError(err.message || "Failed to submit symptoms to the AI Engine.");
      toast({ title: "Submission Failed", description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto pb-12">
        {/* Header Block */}
        <div className="relative mb-8 p-6 rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white overflow-hidden shadow-xl shadow-blue-900/20">
            <div className="absolute top-0 right-0 p-8 opacity-10 blur-2xl">
               <Activity className="w-64 h-64 text-white" />
            </div>
            <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold backdrop-blur-md mb-4 border border-white/10">
                    <Sparkles className="w-3 h-3" /> AI Triage Active
                </span>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">Automated Symptom Intake</h1>
                <p className="text-blue-100/80 max-w-lg text-sm leading-relaxed">
                    Provide your clinical details securely. Our Advanced Gemini neural architecture will instantly structure your records and analyze priority against the live emergency queue.
                </p>
            </div>
        </div>

        {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 mb-6 bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-xl text-sm font-semibold border border-red-500/20 flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 shrink-0" /> {error}
            </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column (Main Data) */}
          <div className="lg:col-span-8 space-y-6">
            
            <CardSection title="Primary Dictation" icon={Mic} number={1} color="blue">
                <p className="text-xs text-muted-foreground mb-4">Press start and describe exactly how you are feeling right now in your native language.</p>
                <SymptomForm onChange={(data) => setSymptomData(data)} />
            </CardSection>

            <CardSection title="Clinical Vitals" icon={Activity} number={3} color="purple">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-4">
                {[
                  { k: "bp_systolic", l: "Systolic BP", p: "120", unit: "mmHg" },
                  { k: "bp_diastolic", l: "Diastolic BP", p: "80", unit: "mmHg" },
                  { k: "pulse", l: "Heart Rate", p: "75", unit: "bpm" },
                  { k: "temperature", l: "Temp", p: "98.6", unit: "°F" },
                  { k: "oxygen_level", l: "Blood O2", p: "98", unit: "%" },
                  { k: "blood_sugar", l: "Glucose", p: "90", unit: "mg/dL" },
                ].map(f => (
                  <div key={f.k} className="relative group">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block ml-1">{f.l}</label>
                    <div className="relative">
                        <input
                        type="number"
                        placeholder={f.p}
                        className="w-full h-11 pl-4 pr-12 rounded-xl border border-border bg-background/50 hover:bg-background focus:bg-background text-sm font-semibold transition-colors focus:ring-2 focus:ring-purple-500/50 outline-none"
                        value={vitals[f.k]}
                        onChange={(e) => setVitals({ ...vitals, [f.k]: Number(e.target.value) })}
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-muted-foreground font-semibold">{f.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardSection>

            <CardSection title="Emergency Red Flags" icon={AlertTriangle} number={5} color="red">
                <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-5 flex gap-3 text-red-600 dark:text-red-400">
                    <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                    <p className="text-sm font-medium leading-snug">Are you currently experiencing any of these critical symptoms? Please select YES immediately so we can prioritize you safely.</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                        ["Chest pain or pressure", "chest_pain"],
                        ["Severe breathing difficulty", "breathing_difficulty"],
                        ["Loss of consciousness", "loss_of_consciousness"],
                        ["Sudden weakness or stroke", "sudden_weakness"],
                    ].map(([q, key]) => (
                        <div key={key} className={`flex items-center justify-between p-3.5 rounded-xl border transition-all ${emergency[key] ? "bg-red-500/10 border-red-500/30" : "bg-background/50 border-border hover:border-border/80"}`}>
                        <span className="text-sm font-semibold text-foreground">{q}</span>
                        <div className="flex bg-secondary p-1 rounded-lg gap-1 border border-border/50">
                            <button onClick={() => setEmergency({ ...emergency, [key]: true })} className={`px-4 py-1.5 min-w-[50px] rounded-md text-[11px] font-bold transition-all ${emergency[key] ? "bg-red-600 text-white shadow-md shadow-red-500/20" : "text-muted-foreground hover:text-foreground"}`}>YES</button>
                            <button onClick={() => setEmergency({ ...emergency, [key]: false })} className={`px-4 py-1.5 min-w-[50px] rounded-md text-[11px] font-bold transition-all ${!emergency[key] ? "bg-zinc-800 dark:bg-zinc-200 text-white dark:text-zinc-900 shadow-md" : "text-muted-foreground hover:text-foreground"}`}>NO</button>
                        </div>
                        </div>
                    ))}
                </div>
            </CardSection>

          </div>

          {/* Right Column (Side Data) */}
          <div className="lg:col-span-4 space-y-6">
            
            <CardSection title="Patient Identity" icon={UserCircle2} number={2} color="emerald">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block ml-1">Full Legal Name</label>
                  <input className="w-full h-10 px-3 rounded-lg border border-border bg-background/50 hover:bg-background focus:bg-background text-sm font-medium transition-colors outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50" value={patientProfile.name} onChange={e => setPatientProfile({...patientProfile, name: e.target.value})} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block ml-1">Age</label>
                    <input type="number" className="w-full h-10 px-3 rounded-lg border border-border bg-background/50 hover:bg-background focus:bg-background text-sm font-medium transition-colors outline-none" value={patientProfile.age} onChange={e => setPatientProfile({...patientProfile, age: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block ml-1">Sex</label>
                    <select className="w-full h-10 px-3 rounded-lg border border-border bg-background/50 hover:bg-background focus:bg-background text-sm font-medium transition-colors outline-none" value={patientProfile.gender} onChange={e => setPatientProfile({...patientProfile, gender: e.target.value})}>
                      <option>Female</option><option>Male</option><option>Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1.5 block ml-1">Contact Phone</label>
                  <input className="w-full h-10 px-3 rounded-lg border border-border bg-background/50 hover:bg-background focus:bg-background text-sm font-medium font-mono transition-colors outline-none" value={patientProfile.phone} onChange={e => setPatientProfile({...patientProfile, phone: e.target.value})} />
                </div>
              </div>
            </CardSection>

            <CardSection title="Medical Profile" icon={ClipboardList} number={4} color="amber">
              <div className="space-y-5">
                <div>
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2.5 block ml-1">Chronic Conditions</label>
                    <div className="flex flex-wrap gap-2">
                    {medicalHistoryOptions.map((h) => {
                        const active = medHistory.includes(h);
                        return (
                        <button key={h} onClick={() => toggleHistory(h)} className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-all border ${active ? "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-400" : "bg-background/50 border-border text-muted-foreground hover:border-border/80"}`}>
                            {h}
                        </button>
                        );
                    })}
                    </div>
                </div>
                <div className="pt-2 border-t border-border/50">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-2.5 block ml-1">Lifestyle Factors</label>
                    <div className="flex gap-2">
                    {[
                        { k: "smoking", l: "Smoker" },
                        { k: "alcohol", l: "Alcohol Intake" },
                    ].map((item) => {
                        const active = lifestyle[item.k];
                        return (
                        <button key={item.k} onClick={() => setLifestyle({ ...lifestyle, [item.k]: !active })} className={`px-3 py-1.5 rounded-md text-xs font-semibold flex-1 transition-all border ${active ? "bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-400" : "bg-background/50 border-border text-muted-foreground hover:border-border/80"}`}>
                            {item.l}
                        </button>
                        );
                    })}
                    </div>
                </div>
              </div>
            </CardSection>

            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }}>
                <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full h-16 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-base font-bold rounded-2xl shadow-xl hover:shadow-2xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 group disabled:opacity-50 ring-1 ring-white/20"
                >
                {loading ? "Transmitting..." : (
                    <>
                    Transmit Record to Triage
                    <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                )}
                </button>
                <p className="text-center text-[10px] uppercase font-bold tracking-widest text-muted-foreground mt-4">HIPAA Compliant System</p>
            </motion.div>

          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ReportSymptoms;
