import { Patient } from "@/data/mockData";
import PriorityBadge from "./PriorityBadge";
import { Brain, TrendingUp } from "lucide-react";

interface PredictionCardProps {
  predictions: Patient["predictions"];
}

const PredictionCard = ({ predictions }: PredictionCardProps) => {
  return (
    <div className="space-y-4">
      {/* Diseases */}
      <div className="glass-card p-5">
        <div className="flex items-center gap-2 mb-4">
          <Brain className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-foreground">AI Prediction</h3>
          <span className="ml-auto text-xs text-muted-foreground">
            Confidence: {predictions.confidence}%
          </span>
        </div>
        <div className="space-y-3">
          {predictions.diseases.map((d) => (
            <div key={d.name} className="flex items-center gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-foreground truncate">{d.name}</span>
                  <span className="text-sm font-bold text-primary">{d.probability}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-700"
                    style={{ width: `${d.probability}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Priority */}
      <div className="glass-card p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">Triage Priority</h3>
          </div>
          <PriorityBadge priority={predictions.priority} size="lg" glow />
        </div>
      </div>

      {/* Reasoning */}
      <div className="glass-card p-5">
        <h3 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Brain className="w-5 h-5 text-primary" />
          AI Reasoning
        </h3>
        <ul className="space-y-2">
          {predictions.reasoning.map((r, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              {r}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PredictionCard;
