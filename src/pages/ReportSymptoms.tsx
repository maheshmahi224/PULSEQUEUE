import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";
import { Mic, Upload, X, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";

const symptomOptions = [
  "Chest Pain", "Shortness of Breath", "Headache", "Dizziness", "Nausea",
  "Abdominal Pain", "Fever", "Cough", "Back Pain", "Fatigue",
  "Blurred Vision", "Numbness", "Sore Throat", "Joint Pain", "Skin Rash",
];

const durationOptions = ["Today", "2-3 days", "1 week", "More"];
const medicalHistoryOptions = ["Diabetes", "Hypertension", "Heart Disease", "Asthma", "Kidney Disease"];

const ReportSymptoms = () => {
  const navigate = useNavigate();
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [painLevel, setPainLevel] = useState(5);
  const [duration, setDuration] = useState("Today");
  const [vitals, setVitals] = useState({ bpSys: "", bpDia: "", sugar: "", temp: "", pulse: "", oxygen: "" });
  const [medHistory, setMedHistory] = useState<string[]>([]);
  const [lifestyle, setLifestyle] = useState({ smoking: false, alcohol: false });
  const [emergency, setEmergency] = useState({ chest: false, breathing: false, consciousness: false, weakness: false });
  const [files, setFiles] = useState<string[]>([]);
  const [isRecording, setIsRecording] = useState(false);

  const toggleSymptom = (s: string) => setSelectedSymptoms((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  const toggleHistory = (h: string) => setMedHistory((prev) => prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]);

  const handleSubmit = () => {
    toast({ title: "Report Submitted", description: "AI is analyzing your symptoms..." });
    setTimeout(() => navigate("/prediction-result"), 1500);
  };

  const painColor = painLevel <= 3 ? "text-priority-low" : painLevel <= 6 ? "text-priority-medium" : "text-destructive";

  const Section = ({ title, number, children }: { title: string; number: number; children: React.ReactNode }) => (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: number * 0.08, type: "spring", stiffness: 300, damping: 25 }}
      className="glass-card p-5 lg:p-6"
    >
      <div className="flex items-center gap-3 mb-4">
        <motion.span
          whileHover={{ scale: 1.15, rotate: 10 }}
          className="w-7 h-7 rounded-full gradient-bg text-primary-foreground text-xs font-bold flex items-center justify-center shadow-md"
        >
          {number}
        </motion.span>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      {children}
    </motion.div>
  );

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Report Symptoms</h1>
          <p className="text-sm text-muted-foreground mt-1">Fill in your symptoms for AI-powered triage analysis</p>
        </motion.div>

        <div className="space-y-4">
          <Section title="Basic Information" number={1}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input placeholder="Full Name" className="input-healthcare" defaultValue="Robert Kim" />
              <input placeholder="Age" type="number" className="input-healthcare" defaultValue={35} />
              <select className="input-healthcare">
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
              <input placeholder="Phone" className="input-healthcare" defaultValue="+1 555-0103" />
            </div>
          </Section>

          <Section title="Symptoms" number={2}>
            <textarea placeholder="Describe your symptoms in detail..." className="input-healthcare w-full h-24 resize-none mb-3" />
            <p className="text-xs text-muted-foreground mb-2">Select matching symptoms:</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {symptomOptions.map((s) => (
                <motion.button
                  key={s}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleSymptom(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedSymptoms.includes(s)
                      ? "gradient-bg text-primary-foreground shadow-md"
                      : "bg-secondary text-secondary-foreground hover:bg-accent"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {selectedSymptoms.includes(s) && (
                      <motion.span initial={{ width: 0 }} animate={{ width: "auto" }} className="inline-flex mr-1">
                        <CheckCircle2 className="w-3 h-3" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {s}
                </motion.button>
              ))}
            </div>

            <div className="mb-4">
              <label className="text-xs text-muted-foreground mb-2 block">
                Pain Level: <span className={`font-bold ${painColor}`}>{painLevel}/10</span>
              </label>
              <input
                type="range" min={1} max={10} value={painLevel}
                onChange={(e) => setPainLevel(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground">
                <span className="text-priority-low">Mild</span>
                <span className="text-destructive">Severe</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {durationOptions.map((d) => (
                <motion.button
                  key={d}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setDuration(d)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    duration === d ? "gradient-bg text-primary-foreground shadow-md" : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {d}
                </motion.button>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsRecording(!isRecording)}
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                isRecording
                  ? "bg-destructive/10 text-destructive border border-destructive/20"
                  : "bg-secondary text-secondary-foreground hover:bg-accent"
              }`}
            >
              <motion.div animate={isRecording ? { scale: [1, 1.2, 1] } : {}} transition={{ duration: 1, repeat: isRecording ? Infinity : 0 }}>
                <Mic className={`w-4 h-4 ${isRecording ? "text-destructive" : "text-primary"}`} />
              </motion.div>
              {isRecording ? "Recording..." : "Voice Input"}
            </motion.button>
          </Section>

          <Section title="Vitals" number={3}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { key: "bpSys", label: "BP Systolic", placeholder: "120" },
                { key: "bpDia", label: "BP Diastolic", placeholder: "80" },
                { key: "sugar", label: "Blood Sugar", placeholder: "mg/dL" },
                { key: "temp", label: "Temperature", placeholder: "°F" },
                { key: "pulse", label: "Pulse", placeholder: "bpm" },
                { key: "oxygen", label: "Oxygen Level", placeholder: "%" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="text-[11px] text-muted-foreground">{field.label}</label>
                  <input
                    placeholder={field.placeholder}
                    className="input-healthcare w-full mt-1"
                    value={vitals[field.key as keyof typeof vitals]}
                    onChange={(e) => setVitals({ ...vitals, [field.key]: e.target.value })}
                  />
                </div>
              ))}
            </div>
            <AnimatePresence>
              {vitals.bpSys && Number(vitals.bpSys) > 140 && (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="inline-flex items-center mt-3 px-2 py-0.5 rounded-full priority-badge-high text-[10px] font-semibold"
                >
                  ⚠️ BP High
                </motion.span>
              )}
            </AnimatePresence>
          </Section>

          <Section title="Medical History" number={4}>
            <div className="flex flex-wrap gap-3 mb-4">
              {medicalHistoryOptions.map((h) => (
                <motion.label
                  key={h}
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg border transition-all ${
                    medHistory.includes(h) ? "border-primary/30 bg-primary/5" : "border-border bg-card"
                  }`}
                >
                  <input type="checkbox" checked={medHistory.includes(h)} onChange={() => toggleHistory(h)} className="rounded border-input accent-primary" />
                  <span className="text-sm text-foreground">{h}</span>
                </motion.label>
              ))}
            </div>
            <div className="flex gap-4">
              {[
                { key: "smoking" as const, label: "Smoking" },
                { key: "alcohol" as const, label: "Alcohol" },
              ].map((item) => (
                <motion.label
                  key={item.key}
                  whileHover={{ scale: 1.02 }}
                  className={`flex items-center gap-2 cursor-pointer px-3 py-2 rounded-lg border transition-all ${
                    lifestyle[item.key] ? "border-destructive/30 bg-destructive/5" : "border-border bg-card"
                  }`}
                >
                  <input type="checkbox" checked={lifestyle[item.key]} onChange={() => setLifestyle({ ...lifestyle, [item.key]: !lifestyle[item.key] })} className="rounded border-input accent-primary" />
                  <span className="text-sm text-foreground">{item.label}</span>
                </motion.label>
              ))}
            </div>
          </Section>

          <Section title="Emergency Questions" number={5}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {([
                ["Chest pain?", "chest"],
                ["Breathing difficulty?", "breathing"],
                ["Loss of consciousness?", "consciousness"],
                ["Sudden weakness?", "weakness"],
              ] as const).map(([q, key]) => (
                <motion.div
                  key={key}
                  whileHover={{ scale: 1.01 }}
                  className={`flex items-center justify-between p-3 rounded-lg transition-all ${
                    emergency[key] ? "bg-destructive/5 border border-destructive/20" : "bg-secondary/50 border border-transparent"
                  }`}
                >
                  <span className="text-sm text-foreground">{q}</span>
                  <div className="flex gap-1">
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setEmergency({ ...emergency, [key]: true })}
                      className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                        emergency[key] ? "bg-destructive text-destructive-foreground shadow-sm" : "bg-card text-muted-foreground hover:bg-secondary"
                      }`}
                    >Yes</motion.button>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setEmergency({ ...emergency, [key]: false })}
                      className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                        !emergency[key] ? "gradient-bg text-primary-foreground shadow-sm" : "bg-card text-muted-foreground hover:bg-secondary"
                      }`}
                    >No</motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </Section>

          <Section title="Upload Reports" number={6}>
            <motion.div
              whileHover={{ borderColor: "hsl(214 100% 52% / 0.5)" }}
              className="border-2 border-dashed border-border rounded-xl p-6 text-center transition-all cursor-pointer hover:bg-primary/[0.02]"
            >
              <motion.div animate={{ y: [0, -4, 0] }} transition={{ duration: 2, repeat: Infinity }}>
                <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              </motion.div>
              <p className="text-sm text-muted-foreground">Drop files here or click to upload</p>
              <p className="text-[11px] text-muted-foreground mt-1">PDF, PNG, JPG up to 10MB</p>
              <input type="file" className="hidden" onChange={() => setFiles([...files, "report.pdf"])} />
            </motion.div>
            <AnimatePresence>
              {files.length > 0 && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-3 space-y-2 overflow-hidden"
                >
                  {files.map((f, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      exit={{ x: 10, opacity: 0 }}
                      className="flex items-center justify-between p-2 rounded-lg bg-secondary"
                    >
                      <span className="text-xs text-foreground">{f}</span>
                      <button onClick={() => setFiles(files.filter((_, j) => j !== i))}><X className="w-3 h-3 text-muted-foreground hover:text-destructive transition-colors" /></button>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </Section>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              onClick={handleSubmit}
              className="w-full h-12 text-base font-semibold gradient-bg border-0 shadow-lg hover:shadow-xl transition-all group"
            >
              <Send className="w-4 h-4 mr-2 group-hover:translate-x-1 transition-transform" />
              Submit for AI Analysis
            </Button>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ReportSymptoms;
