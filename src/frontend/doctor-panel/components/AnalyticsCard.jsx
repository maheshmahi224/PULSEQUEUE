/**
 * Doctor Panel — AnalyticsCard
 *
 * A single stats card used on the Analytics page.
 */
import { motion } from "framer-motion";

const AnalyticsCard = ({ label, value, icon: Icon, color = "text-primary", bg = "bg-primary/10", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    whileHover={{ y: -4 }}
    transition={{ type: "spring", stiffness: 300, damping: 24, delay }}
    className="stat-card shimmer"
  >
    <div className="flex items-center justify-between mb-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center`}>
        {Icon && <Icon className={`w-4 h-4 ${color}`} />}
      </div>
    </div>
    <motion.p
      className={`text-3xl font-bold ${color}`}
      initial={{ scale: 0.5 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200, delay: delay + 0.1 }}
    >
      {value}
    </motion.p>
  </motion.div>
);

export default AnalyticsCard;
