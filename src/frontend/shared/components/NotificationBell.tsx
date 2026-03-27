import { Bell } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Notification {
  id: string;
  title: string;
  body: string;
  type: "emergency" | "info";
}

interface NotificationBellProps {
  notifications?: Notification[];
}

const defaultNotifications: Notification[] = [
  { id: "1", title: "🚨 Emergency Alert", body: "Patient P-1001 flagged as critical", type: "emergency" },
  { id: "2", title: "Queue Updated", body: "Your position changed to #3", type: "info" },
];

const NotificationBell = ({ notifications = defaultNotifications }: NotificationBellProps) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <motion.button
        id="notification-bell"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setOpen((o) => !o)}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors relative"
        aria-label="Notifications"
      >
        <Bell className="w-4 h-4" />
        {notifications.length > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-destructive rounded-full border-2 border-card"
          />
        )}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="absolute right-0 top-10 w-72 glass-card p-3 z-50"
          >
            <p className="text-xs font-semibold text-foreground mb-2">Notifications</p>
            <div className="space-y-2">
              {notifications.map((n, i) => (
                <motion.div
                  key={n.id}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.07 }}
                  className={`p-2 rounded-lg ${
                    n.type === "emergency"
                      ? "bg-destructive/5 border border-destructive/10"
                      : "bg-secondary"
                  }`}
                >
                  <p className={`text-xs font-medium ${n.type === "emergency" ? "text-destructive" : "text-foreground"}`}>
                    {n.title}
                  </p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">{n.body}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NotificationBell;
