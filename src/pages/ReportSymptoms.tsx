import DashboardLayout from "@/components/DashboardLayout";
import { useState } from "react";
import { Mic, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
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

  const toggleSymptom = (s: string) => setSelectedSymptoms((prev) => prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]);
  const toggleHistory = (h: string) => setMedHistory((prev) => prev.includes(h) ? prev.filter((x) => x !== h) : [...prev, h]);

  const handleSubmit = () => {
    toast({ title: "Report Submitted", description: "AI is analyzing your symptoms..." });
    setTimeout(() => navigate("/prediction-result"), 1500);
  };

  const Section = ({ title, number, children }: { title: string; number: number; children: React.ReactNode }) => (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: number * 0.08 }} className="glass-card p-5 lg:p-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="w-7 h-7 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center">{number}</span>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      {children}
    </motion.div>
  );

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Report Symptoms</h1>
          <p className="text-sm text-muted-foreground mt-1">Fill in your symptoms for AI-powered triage analysis</p>
        </div>

        <div className="space-y-4">
          {/* Section 1: Basic Info */}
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

          {/* Section 2: Symptoms */}
          <Section title="Symptoms" number={2}>
            <textarea placeholder="Describe your symptoms in detail..." className="input-healthcare w-full h-24 resize-none mb-3" />
            <p className="text-xs text-muted-foreground mb-2">Select matching symptoms:</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {symptomOptions.map((s) => (
                <button
                  key={s}
                  onClick={() => toggleSymptom(s)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                    selectedSymptoms.includes(s)
                      ? "bg-primary text-primary-foreground"
                      : "bg-secondary text-secondary-foreground hover:bg-accent"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div className="mb-4">
              <label className="text-xs text-muted-foreground mb-2 block">Pain Level: <span className="font-bold text-foreground">{painLevel}/10</span></label>
              <input
                type="range" min={1} max={10} value={painLevel}
                onChange={(e) => setPainLevel(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground"><span>Mild</span><span>Severe</span></div>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {durationOptions.map((d) => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    duration === d ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary text-secondary-foreground text-xs font-medium hover:bg-accent transition-colors">
              <Mic className="w-4 h-4 text-primary" /> Voice Input
            </button>
          </Section>

          {/* Section 3: Vitals */}
          <Section title="Vitals" number={3}>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-[11px] text-muted-foreground">BP Systolic</label>
                <input placeholder="120" className="input-healthcare w-full mt-1" value={vitals.bpSys} onChange={(e) => setVitals({ ...vitals, bpSys: e.target.value })} />
              </div>
              <div>
                <label className="text-[11px] text-muted-foreground">BP Diastolic</label>
                <input placeholder="80" className="input-healthcare w-full mt-1" value={vitals.bpDia} onChange={(e) => setVitals({ ...vitals, bpDia: e.target.value })} />
              </div>
              <div>
                <label className="text-[11px] text-muted-foreground">Blood Sugar</label>
                <input placeholder="mg/dL" className="input-healthcare w-full mt-1" value={vitals.sugar} onChange={(e) => setVitals({ ...vitals, sugar: e.target.value })} />
              </div>
              <div>
                <label className="text-[11px] text-muted-foreground">Temperature</label>
                <input placeholder="°F" className="input-healthcare w-full mt-1" value={vitals.temp} onChange={(e) => setVitals({ ...vitals, temp: e.target.value })} />
              </div>
              <div>
                <label className="text-[11px] text-muted-foreground">Pulse</label>
                <input placeholder="bpm" className="input-healthcare w-full mt-1" value={vitals.pulse} onChange={(e) => setVitals({ ...vitals, pulse: e.target.value })} />
              </div>
              <div>
                <label className="text-[11px] text-muted-foreground">Oxygen Level</label>
                <input placeholder="%" className="input-healthcare w-full mt-1" value={vitals.oxygen} onChange={(e) => setVitals({ ...vitals, oxygen: e.target.value })} />
              </div>
            </div>
            {vitals.bpSys && Number(vitals.bpSys) > 140 && (
              <span className="inline-flex items-center mt-3 px-2 py-0.5 rounded-full priority-badge-high text-[10px] font-semibold">BP High</span>
            )}
          </Section>

          {/* Section 4: Medical History */}
          <Section title="Medical History" number={4}>
            <div className="flex flex-wrap gap-3 mb-4">
              {medicalHistoryOptions.map((h) => (
                <label key={h} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={medHistory.includes(h)} onChange={() => toggleHistory(h)} className="rounded border-input accent-primary" />
                  <span className="text-sm text-foreground">{h}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={lifestyle.smoking} onChange={() => setLifestyle({ ...lifestyle, smoking: !lifestyle.smoking })} className="rounded border-input accent-primary" />
                <span className="text-sm text-foreground">Smoking</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={lifestyle.alcohol} onChange={() => setLifestyle({ ...lifestyle, alcohol: !lifestyle.alcohol })} className="rounded border-input accent-primary" />
                <span className="text-sm text-foreground">Alcohol</span>
              </label>
            </div>
          </Section>

          {/* Section 5: Emergency */}
          <Section title="Emergency Questions" number={5}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {([
                ["Chest pain?", "chest"],
                ["Breathing difficulty?", "breathing"],
                ["Loss of consciousness?", "consciousness"],
                ["Sudden weakness?", "weakness"],
              ] as const).map(([q, key]) => (
                <div key={key} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                  <span className="text-sm text-foreground">{q}</span>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setEmergency({ ...emergency, [key]: true })}
                      className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                        emergency[key] ? "bg-destructive text-destructive-foreground" : "bg-card text-muted-foreground"
                      }`}
                    >Yes</button>
                    <button
                      onClick={() => setEmergency({ ...emergency, [key]: false })}
                      className={`px-3 py-1 rounded text-xs font-medium transition-all ${
                        !emergency[key] ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground"
                      }`}
                    >No</button>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Section 6: Upload */}
          <Section title="Upload Reports" number={6}>
            <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors">
              <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Drop files here or click to upload</p>
              <p className="text-[11px] text-muted-foreground mt-1">PDF, PNG, JPG up to 10MB</p>
              <input type="file" className="hidden" onChange={() => setFiles([...files, "report.pdf"])} />
            </div>
            {files.length > 0 && (
              <div className="mt-3 space-y-2">
                {files.map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-secondary">
                    <span className="text-xs text-foreground">{f}</span>
                    <button onClick={() => setFiles(files.filter((_, j) => j !== i))}><X className="w-3 h-3 text-muted-foreground" /></button>
                  </div>
                ))}
              </div>
            )}
          </Section>

          <Button onClick={handleSubmit} className="w-full h-12 text-base font-semibold">
            Submit for AI Analysis
          </Button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ReportSymptoms;
