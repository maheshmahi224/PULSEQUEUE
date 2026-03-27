/**
 * Doctor Panel — RiskIndicator
 *
 * A small animated risk-score bar used inside the patient detail panel.
 */
import { motion } from "framer-motion";

const riskColor = (score) => {
  if (score > 70) return "bg-destructive";
  if (score > 40) return "bg-priority-medium";
  return "bg-priority-low";
};

const RiskIndicator = ({ score = 0, label = true }) => (
  <div className="w-full space-y-1">
    {label && (
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Risk Score</span>
        <span className="font-semibold text-foreground">{score}%</span>
      </div>
    )}
    <div className="risk-bar-track">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${score}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
        className={`risk-bar-fill ${riskColor(score)}`}
      />
    </div>
  </div>
);

export default RiskIndicator;
