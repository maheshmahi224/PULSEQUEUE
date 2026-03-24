import { useRole } from "@/context/RoleContext";
import { Bell, Moon, Sun, User, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TopNavbar = () => {
  const { role, setRole, isDark, toggleDark } = useRole();
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="h-14 border-b border-border bg-card/80 backdrop-blur-md flex items-center px-4 lg:px-6 justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">PQ</span>
          </div>
          <span className="font-bold text-foreground text-lg tracking-tight hidden sm:inline">
            Pulse<span className="text-primary">Queue</span>
          </span>
        </div>

        {/* Role Switcher */}
        <div className="ml-4 flex items-center bg-secondary rounded-lg p-0.5">
          <button
            onClick={() => setRole("patient")}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
              role === "patient" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Patient
          </button>
          <button
            onClick={() => setRole("doctor")}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all ${
              role === "doctor" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Doctor
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={toggleDark} className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <div className="relative">
          <button
            onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-destructive rounded-full border-2 border-card" />
          </button>
          <AnimatePresence>
            {showNotif && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="absolute right-0 top-10 w-72 glass-card p-3 z-50"
              >
                <p className="text-xs font-semibold text-foreground mb-2">Notifications</p>
                <div className="space-y-2">
                  <div className="p-2 rounded-lg bg-destructive/5 border border-destructive/10">
                    <p className="text-xs font-medium text-destructive">🚨 Emergency Alert</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Patient P-1001 flagged as critical</p>
                  </div>
                  <div className="p-2 rounded-lg bg-secondary">
                    <p className="text-xs font-medium text-foreground">Queue Updated</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Your position changed to #3</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <button
            onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
            className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-secondary transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="text-xs font-medium text-foreground hidden sm:inline">
              {role === "patient" ? "Robert Kim" : "Dr. Sarah Chen"}
            </span>
            <ChevronDown className="w-3 h-3 text-muted-foreground" />
          </button>
          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="absolute right-0 top-10 w-48 glass-card p-2 z-50"
              >
                {["Profile", "Settings", "Logout"].map((item) => (
                  <button key={item} className="w-full text-left px-3 py-2 text-xs text-foreground hover:bg-secondary rounded-lg transition-colors">
                    {item}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
