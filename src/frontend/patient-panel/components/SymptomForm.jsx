/**
 * Patient Panel — SymptomForm component
 *
 * Renders the symptom selection chips, pain-level slider, and features
 * Multilingual AI Voice recognition powered by Gemini.
 */
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Mic, Languages, Loader2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { extractSymptomsFromText } from "../services/api";

const SYMPTOM_OPTIONS = [
  "Chest Pain", "Shortness of Breath", "Headache", "Dizziness", "Nausea",
  "Abdominal Pain", "Fever", "Cough", "Back Pain", "Fatigue",
  "Blurred Vision", "Numbness", "Sore Throat", "Joint Pain", "Skin Rash",
];
const DURATION_OPTIONS = ["Today", "2-3 days", "1 week", "More"];

// Support multilingual dictation
const LANGUAGES = [
  { code: "en-US", name: "English" },
  { code: "es-ES", name: "Español" },
  { code: "hi-IN", name: "हिन्दी (Hindi)" },
  { code: "fr-FR", name: "Français" },
  { code: "ar-SA", name: "العربية (Arabic)" },
  { code: "zh-CN", name: "中文 (Chinese)" },
];

const SymptomForm = ({ onChange }) => {
  const [selected, setSelected] = useState([]);
  const [pain, setPain] = useState(5);
  const [duration, setDuration] = useState("Today");
  const [symptomsText, setSymptomsText] = useState("");
  
  // Voice AI State
  const [recording, setRecording] = useState(false);
  const [processingAI, setProcessingAI] = useState(false);
  const [language, setLanguage] = useState("en-US");
  
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Initialize Web Speech API
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;

      recognitionRef.current.onresult = async (event) => {
        const transcript = event.results[0][0].transcript;
        setSymptomsText((prev) => prev ? `${prev} ${transcript}` : transcript);
        setRecording(false);
        
        // Auto-process transcript using Gemini
        await processAITranscript(transcript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setRecording(false);
      };

      recognitionRef.current.onend = () => {
        setRecording(false);
      };
    }
    
    // Cleanup
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
    };
  }, []);

  const toggleRecording = () => {
    if (recording) {
      recognitionRef.current?.stop();
      setRecording(false);
    } else {
      if (recognitionRef.current) {
        recognitionRef.current.lang = language;
        recognitionRef.current.start();
        setRecording(true);
      } else {
        alert("Your browser does not support Speech Recognition. Please use Chrome/Edge.");
      }
    }
  };

  const processAITranscript = async (textToProcess) => {
    if (!textToProcess) return;
    setProcessingAI(true);
    try {
      // Calls Gemini to extract structured JSON from raw multilingual text
      const extracted = await extractSymptomsFromText(textToProcess);
      
      if (extracted) {
        // Update Form state dynamically
        const newSymptoms = Array.from(new Set([...selected, ...(extracted.symptoms || [])]));
        
        // Map any extracted symptoms to our standard SYMPTOM_OPTIONS if they closely match
        const standardizedSymptoms = newSymptoms.map(newSymp => {
           const match = SYMPTOM_OPTIONS.find(opt => opt.toLowerCase() === newSymp.toLowerCase());
           return match || newSymp;
        });

        setSelected(standardizedSymptoms);
        if (extracted.pain_level) setPain(extracted.pain_level);
        if (extracted.duration && DURATION_OPTIONS.includes(extracted.duration)) {
          setDuration(extracted.duration);
        }

        // Parent callback
        onChange?.({ 
          symptoms: standardizedSymptoms, 
          symptomsText: textToProcess,
          painLevel: extracted.pain_level || pain, 
          duration: extracted.duration || duration 
        });
      }
    } catch (error) {
      console.error("Gemini failed to extract symptoms:", error);
    } finally {
      setProcessingAI(false);
    }
  };

  const toggleSymptom = (s) => {
    const next = selected.includes(s) ? selected.filter((x) => x !== s) : [...selected, s];
    setSelected(next);
    onChange?.({ symptoms: next, symptomsText, painLevel: pain, duration });
  };

  const handleManualTextChange = (e) => {
    setSymptomsText(e.target.value);
    onChange?.({ symptoms: selected, symptomsText: e.target.value, painLevel: pain, duration });
  };

  const painColor = pain <= 3 ? "text-priority-low" : pain <= 6 ? "text-priority-medium" : "text-destructive";

  return (
    <div className="space-y-5">
      
      {/* Voice Integration Header Row */}
      <div className="flex flex-col sm:flex-row gap-3">
        <textarea
          value={symptomsText}
          onChange={handleManualTextChange}
          placeholder="Describe your symptoms in detail, or use voice..."
          className="input-healthcare w-full h-24 resize-none flex-grow"
        />
        
        <div className="flex sm:flex-col gap-2 shrink-0 justify-between">
          <select 
            className="input-healthcare py-1 h-9 text-xs flex-1 sm:flex-none cursor-pointer"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            disabled={recording || processingAI}
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>

          <motion.button
            whileHover={{ scale: 1.02 }} 
            whileTap={{ scale: 0.98 }}
            onClick={(e) => { e.preventDefault(); toggleRecording(); }}
            disabled={processingAI}
            className={`flex items-center justify-center gap-2 px-3 py-2 h-12 flex-1 sm:flex-none rounded-lg text-sm font-semibold transition-all shadow-md ${
              recording 
                ? "bg-destructive/10 text-destructive ring-1 ring-destructive/50" 
                : processingAI 
                  ? "bg-primary/20 text-primary cursor-not-allowed"
                  : "bg-primary text-primary-foreground hover:shadow-lg"
            }`}
          >
            {processingAI ? (
               <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}>
                 <Loader2 className="w-5 h-5" />
               </motion.div>
            ) : recording ? (
              <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }}>
                <Mic className="w-5 h-5" />
              </motion.div>
            ) : (
              <Mic className="w-5 h-5" />
            )}
            
            {recording ? "Stop Recording" : processingAI ? "AI Scanning..." : "Start Voice Dictation"}
          </motion.button>
        </div>
      </div>

      {/* Structured Extraction Notice */}
      <AnimatePresence>
        {processingAI && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }} 
            animate={{ opacity: 1, height: 'auto' }} 
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-primary font-medium flex items-center gap-2 bg-primary/5 p-2 rounded-md"
          >
            <Languages className="w-4 h-4 animate-pulse" />
            Gemini is translating and structuring your symptoms...
          </motion.div>
        )}
      </AnimatePresence>

      {/* Symptom chips */}
      <div className="flex flex-wrap gap-2">
        {Array.from(new Set([...SYMPTOM_OPTIONS, ...selected])).map((s) => (
          <motion.button
            key={s}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.preventDefault(); toggleSymptom(s); }}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              selected.includes(s)
                ? "gradient-bg text-primary-foreground shadow-md"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            <AnimatePresence mode="wait">
              {selected.includes(s) && (
                <motion.span initial={{ width: 0 }} animate={{ width: "auto" }} className="inline-flex mr-1">
                  <CheckCircle2 className="w-3 h-3" />
                </motion.span>
              )}
            </AnimatePresence>
            {s}
          </motion.button>
        ))}
      </div>

      {/* Pain slider */}
      <div>
        <label className="text-xs text-muted-foreground mb-1 block">
          Pain Level: <span className={`font-bold ${painColor}`}>{pain}/10</span>
        </label>
        <input
          type="range" min={1} max={10} value={pain}
          onChange={(e) => { setPain(Number(e.target.value)); onChange?.({ symptoms: selected, symptomsText, painLevel: Number(e.target.value), duration }); }}
          className="w-full accent-primary"
        />
        <div className="flex justify-between text-[10px] text-muted-foreground">
          <span className="text-priority-low">Mild</span>
          <span className="text-destructive">Severe</span>
        </div>
      </div>

      {/* Duration */}
      <div className="flex flex-wrap gap-2">
        {DURATION_OPTIONS.map((d) => (
          <motion.button
            key={d}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={(e) => { e.preventDefault(); setDuration(d); onChange?.({ symptoms: selected, symptomsText, painLevel: pain, duration: d }); }}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
              duration === d ? "gradient-bg text-primary-foreground shadow-md" : "bg-secondary text-secondary-foreground"
            }`}
          >
            {d}
          </motion.button>
        ))}
      </div>
      
    </div>
  );
};

export default SymptomForm;
