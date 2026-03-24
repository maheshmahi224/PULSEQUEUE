export type Priority = "HIGH" | "MEDIUM" | "LOW";
export type PatientStatus = "waiting" | "in-progress" | "completed" | "emergency";

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: string;
  phone: string;
  symptoms: string[];
  symptomsText: string;
  painLevel: number;
  duration: string;
  vitals: {
    bpSystolic: number;
    bpDiastolic: number;
    bloodSugar: number;
    temperature: number;
    pulse: number;
    oxygenLevel: number;
  };
  medicalHistory: string[];
  lifestyle: { smoking: boolean; alcohol: boolean };
  emergencyFlags: {
    chestPain: boolean;
    breathingDifficulty: boolean;
    lossOfConsciousness: boolean;
    suddenWeakness: boolean;
  };
  predictions: {
    diseases: { name: string; probability: number }[];
    priority: Priority;
    reasoning: string[];
    confidence: number;
  };
  queuePosition: number;
  estimatedWait: number;
  status: PatientStatus;
  riskScore: number;
  submittedAt: string;
  doctorNotes: { text: string; timestamp: string; doctor: string }[];
}

export const mockPatients: Patient[] = [
  {
    id: "P-1001",
    name: "James Wilson",
    age: 62,
    gender: "Male",
    phone: "+1 555-0101",
    symptoms: ["Chest Pain", "Shortness of Breath", "Dizziness"],
    symptomsText: "Severe chest pain radiating to left arm, difficulty breathing for 30 minutes",
    painLevel: 8,
    duration: "Today",
    vitals: { bpSystolic: 180, bpDiastolic: 110, bloodSugar: 220, temperature: 99.1, pulse: 110, oxygenLevel: 92 },
    medicalHistory: ["Hypertension", "Diabetes"],
    lifestyle: { smoking: true, alcohol: false },
    emergencyFlags: { chestPain: true, breathingDifficulty: true, lossOfConsciousness: false, suddenWeakness: false },
    predictions: {
      diseases: [{ name: "Myocardial Infarction", probability: 72 }, { name: "Angina Pectoris", probability: 18 }, { name: "Pulmonary Embolism", probability: 7 }],
      priority: "HIGH",
      reasoning: ["Symptoms match cardiac emergency pattern", "BP critically elevated at 180/110", "Age and smoking history increase risk", "Blood sugar elevated indicating metabolic stress"],
      confidence: 89,
    },
    queuePosition: 1,
    estimatedWait: 0,
    status: "emergency",
    riskScore: 94,
    submittedAt: "2026-03-24T08:15:00Z",
    doctorNotes: [
      { text: "Patient presenting with acute chest pain. ECG ordered immediately.", timestamp: "2026-03-24T08:20:00Z", doctor: "Dr. Sarah Chen" },
      { text: "Troponin levels elevated. Cardiology consult requested.", timestamp: "2026-03-24T08:35:00Z", doctor: "Dr. Sarah Chen" },
    ],
  },
  {
    id: "P-1002",
    name: "Maria Garcia",
    age: 45,
    gender: "Female",
    phone: "+1 555-0102",
    symptoms: ["Severe Headache", "Nausea", "Blurred Vision"],
    symptomsText: "Sudden onset severe headache with nausea and visual disturbances",
    painLevel: 7,
    duration: "Today",
    vitals: { bpSystolic: 165, bpDiastolic: 95, bloodSugar: 110, temperature: 98.6, pulse: 88, oxygenLevel: 97 },
    medicalHistory: ["Hypertension"],
    lifestyle: { smoking: false, alcohol: false },
    emergencyFlags: { chestPain: false, breathingDifficulty: false, lossOfConsciousness: false, suddenWeakness: true },
    predictions: {
      diseases: [{ name: "Hypertensive Crisis", probability: 55 }, { name: "Migraine with Aura", probability: 30 }, { name: "TIA", probability: 10 }],
      priority: "HIGH",
      reasoning: ["BP significantly elevated", "Sudden onset neurological symptoms", "Risk of stroke requires urgent evaluation"],
      confidence: 78,
    },
    queuePosition: 2,
    estimatedWait: 5,
    status: "waiting",
    riskScore: 82,
    submittedAt: "2026-03-24T08:30:00Z",
    doctorNotes: [],
  },
  {
    id: "P-1003",
    name: "Robert Kim",
    age: 35,
    gender: "Male",
    phone: "+1 555-0103",
    symptoms: ["Abdominal Pain", "Fever", "Loss of Appetite"],
    symptomsText: "Sharp pain in lower right abdomen with fever for 2 days",
    painLevel: 6,
    duration: "2-3 days",
    vitals: { bpSystolic: 130, bpDiastolic: 85, bloodSugar: 95, temperature: 101.2, pulse: 92, oxygenLevel: 98 },
    medicalHistory: [],
    lifestyle: { smoking: false, alcohol: true },
    emergencyFlags: { chestPain: false, breathingDifficulty: false, lossOfConsciousness: false, suddenWeakness: false },
    predictions: {
      diseases: [{ name: "Appendicitis", probability: 68 }, { name: "Gastroenteritis", probability: 20 }, { name: "Kidney Stone", probability: 8 }],
      priority: "MEDIUM",
      reasoning: ["Location and character of pain suggest appendicitis", "Elevated temperature supports infection", "Surgical evaluation recommended"],
      confidence: 74,
    },
    queuePosition: 3,
    estimatedWait: 12,
    status: "waiting",
    riskScore: 65,
    submittedAt: "2026-03-24T08:45:00Z",
    doctorNotes: [{ text: "Abdominal exam scheduled. NPO status initiated.", timestamp: "2026-03-24T09:00:00Z", doctor: "Dr. Michael Ross" }],
  },
  {
    id: "P-1004",
    name: "Emily Thompson",
    age: 28,
    gender: "Female",
    phone: "+1 555-0104",
    symptoms: ["Sore Throat", "Mild Fever", "Cough"],
    symptomsText: "Sore throat and cough for 3 days with mild fever",
    painLevel: 3,
    duration: "2-3 days",
    vitals: { bpSystolic: 118, bpDiastolic: 75, bloodSugar: 90, temperature: 99.8, pulse: 78, oxygenLevel: 99 },
    medicalHistory: ["Asthma"],
    lifestyle: { smoking: false, alcohol: false },
    emergencyFlags: { chestPain: false, breathingDifficulty: false, lossOfConsciousness: false, suddenWeakness: false },
    predictions: {
      diseases: [{ name: "Upper Respiratory Infection", probability: 75 }, { name: "Strep Throat", probability: 18 }, { name: "Viral Pharyngitis", probability: 5 }],
      priority: "LOW",
      reasoning: ["Symptoms consistent with common URI", "Vitals within normal range", "Asthma history noted - monitor respiratory status"],
      confidence: 85,
    },
    queuePosition: 5,
    estimatedWait: 35,
    status: "waiting",
    riskScore: 22,
    submittedAt: "2026-03-24T09:10:00Z",
    doctorNotes: [],
  },
  {
    id: "P-1005",
    name: "David Chen",
    age: 55,
    gender: "Male",
    phone: "+1 555-0105",
    symptoms: ["Back Pain", "Numbness", "Difficulty Walking"],
    symptomsText: "Severe lower back pain with leg numbness for 1 week",
    painLevel: 7,
    duration: "1 week",
    vitals: { bpSystolic: 140, bpDiastolic: 88, bloodSugar: 105, temperature: 98.4, pulse: 76, oxygenLevel: 98 },
    medicalHistory: ["Heart Disease"],
    lifestyle: { smoking: false, alcohol: true },
    emergencyFlags: { chestPain: false, breathingDifficulty: false, lossOfConsciousness: false, suddenWeakness: true },
    predictions: {
      diseases: [{ name: "Lumbar Disc Herniation", probability: 60 }, { name: "Spinal Stenosis", probability: 25 }, { name: "Cauda Equina Syndrome", probability: 10 }],
      priority: "MEDIUM",
      reasoning: ["Neurological symptoms warrant urgent imaging", "Progressive weakness is concerning", "Cardiac history requires monitoring"],
      confidence: 70,
    },
    queuePosition: 4,
    estimatedWait: 20,
    status: "waiting",
    riskScore: 58,
    submittedAt: "2026-03-24T09:25:00Z",
    doctorNotes: [],
  },
  {
    id: "P-1006",
    name: "Lisa Patel",
    age: 40,
    gender: "Female",
    phone: "+1 555-0106",
    symptoms: ["Skin Rash", "Itching", "Mild Swelling"],
    symptomsText: "Spreading rash on arms and torso with itching",
    painLevel: 2,
    duration: "2-3 days",
    vitals: { bpSystolic: 120, bpDiastolic: 78, bloodSugar: 88, temperature: 98.6, pulse: 72, oxygenLevel: 99 },
    medicalHistory: [],
    lifestyle: { smoking: false, alcohol: false },
    emergencyFlags: { chestPain: false, breathingDifficulty: false, lossOfConsciousness: false, suddenWeakness: false },
    predictions: {
      diseases: [{ name: "Contact Dermatitis", probability: 65 }, { name: "Allergic Reaction", probability: 25 }, { name: "Eczema", probability: 8 }],
      priority: "LOW",
      reasoning: ["No systemic symptoms", "Vitals completely normal", "Topical treatment likely sufficient"],
      confidence: 80,
    },
    queuePosition: 6,
    estimatedWait: 45,
    status: "waiting",
    riskScore: 15,
    submittedAt: "2026-03-24T09:40:00Z",
    doctorNotes: [],
  },
];

export const currentPatient = mockPatients[2]; // Robert Kim as the logged-in patient
