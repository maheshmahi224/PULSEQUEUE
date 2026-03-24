import { Patient } from "@/data/mockData";
import { AlertTriangle, CheckCircle } from "lucide-react";

interface VitalsCardProps {
  vitals: Patient["vitals"];
}

const VitalItem = ({ label, value, unit, isAbnormal }: { label: string; value: number; unit: string; isAbnormal: boolean }) => (
  <div className={`glass-card p-3 flex flex-col gap-1 ${isAbnormal ? "border-destructive/30" : ""}`}>
    <span className="text-xs text-muted-foreground">{label}</span>
    <div className="flex items-center gap-1.5">
      <span className="text-lg font-bold text-foreground">{value}</span>
      <span className="text-xs text-muted-foreground">{unit}</span>
      {isAbnormal ? (
        <AlertTriangle className="w-3.5 h-3.5 text-destructive ml-auto" />
      ) : (
        <CheckCircle className="w-3.5 h-3.5 text-priority-low ml-auto" />
      )}
    </div>
    {isAbnormal && <span className="text-[10px] font-medium text-destructive">Abnormal</span>}
  </div>
);

const VitalsCard = ({ vitals }: VitalsCardProps) => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
      <VitalItem label="Blood Pressure" value={vitals.bpSystolic} unit={`/${vitals.bpDiastolic} mmHg`} isAbnormal={vitals.bpSystolic > 140 || vitals.bpDiastolic > 90} />
      <VitalItem label="Blood Sugar" value={vitals.bloodSugar} unit="mg/dL" isAbnormal={vitals.bloodSugar > 140} />
      <VitalItem label="Temperature" value={vitals.temperature} unit="°F" isAbnormal={vitals.temperature > 100.4} />
      <VitalItem label="Pulse" value={vitals.pulse} unit="bpm" isAbnormal={vitals.pulse > 100 || vitals.pulse < 60} />
      <VitalItem label="Oxygen Level" value={vitals.oxygenLevel} unit="%" isAbnormal={vitals.oxygenLevel < 95} />
    </div>
  );
};

export default VitalsCard;
