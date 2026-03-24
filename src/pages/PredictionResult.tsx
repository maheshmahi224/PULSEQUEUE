import DashboardLayout from "@/components/DashboardLayout";
import PredictionCard from "@/components/PredictionCard";
import VitalsCard from "@/components/VitalsCard";
import { currentPatient } from "@/data/mockData";
import { Clock, Hash } from "lucide-react";
import { motion } from "framer-motion";

const PredictionResult = () => {
  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Prediction Results</h1>
          <p className="text-sm text-muted-foreground mt-1">AI-powered triage analysis for your submitted symptoms</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            <PredictionCard predictions={currentPatient.predictions} />
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            {/* Vitals */}
            <div className="glass-card p-5">
              <h3 className="font-semibold text-foreground mb-3">Vitals Summary</h3>
              <VitalsCard vitals={currentPatient.vitals} />
            </div>

            {/* Queue */}
            <div className="glass-card p-5">
              <h3 className="font-semibold text-foreground mb-4">Queue Assignment</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg bg-secondary/50">
                  <Hash className="w-5 h-5 text-primary mx-auto mb-1" />
                  <p className="text-3xl font-bold text-foreground">#{currentPatient.queuePosition}</p>
                  <p className="text-[11px] text-muted-foreground">Queue Position</p>
                </div>
                <div className="text-center p-4 rounded-lg bg-secondary/50">
                  <Clock className="w-5 h-5 text-primary mx-auto mb-1" />
                  <p className="text-3xl font-bold text-primary">{currentPatient.estimatedWait}m</p>
                  <p className="text-[11px] text-muted-foreground">Estimated Wait</p>
                </div>
              </div>
            </div>

            {/* Doctor Notes */}
            <div className="glass-card p-5">
              <h3 className="font-semibold text-foreground mb-3">Doctor Notes</h3>
              {currentPatient.doctorNotes.length > 0 ? (
                <div className="space-y-2">
                  {currentPatient.doctorNotes.map((n, i) => (
                    <div key={i} className="p-3 rounded-lg bg-secondary/50 text-sm">
                      <p className="text-foreground">{n.text}</p>
                      <p className="text-[11px] text-muted-foreground mt-1">{n.doctor}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">No notes yet from your doctor.</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default PredictionResult;
