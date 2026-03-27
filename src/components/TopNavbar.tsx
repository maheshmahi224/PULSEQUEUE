import { useRole } from "@/context/RoleContext";
import { Bell, Moon, Sun, User, ChevronDown, Sparkles } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useTheme } from "next-themes";

const TopNavbar = () => {
  const { role, setRole } = useRole();
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("patient_token");
    localStorage.removeItem("doctor_token");
    localStorage.clear();
    navigate("/login");
  };

  return (
    <header className="h-14 border-b border-border bg-card/80 backdrop-blur-md flex items-center px-4 lg:px-6 justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
            className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center shadow-lg"
            style={{ boxShadow: '0 4px 14px hsl(214 100% 52% / 0.35)' }}
          >
            <span className="text-primary-foreground font-bold text-sm">PQ</span>
          </motion.div>
          <span className="font-bold text-foreground text-lg tracking-tight hidden sm:inline">
            Pulse<span className="gradient-text">Queue</span>
          </span>
        </div>

        {/* Role Switcher */}
        <div className="ml-4 flex items-center bg-secondary rounded-lg p-0.5 relative">
          <motion.div
            className="absolute h-[calc(100%-4px)] rounded-md gradient-bg"
            layout
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            style={{
              width: "calc(50% - 2px)",
              left: role === "patient" ? "2px" : "calc(50%)",
              top: "2px",
            }}
          />
          <button
            onClick={() => setRole("patient")}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all relative z-10 ${
              role === "patient" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Patient
          </button>
          <button
            onClick={() => setRole("doctor")}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-all relative z-10 ${
              role === "doctor" ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Doctor
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9, rotate: 180 }}
          onClick={() => setTheme(isDark ? "light" : "dark")}
          className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
        >
          <AnimatePresence mode="wait">
            {!isDark ? (
              <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Sun className="w-4 h-4" />
              </motion.div>
            ) : (
              <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}>
                <Moon className="w-4 h-4" />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => { setShowNotif(!showNotif); setShowProfile(false); }}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors relative"
          >
            <Bell className="w-4 h-4" />
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-destructive rounded-full border-2 border-card"
            />
          </motion.button>
          <AnimatePresence>
            {showNotif && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="absolute right-0 top-10 w-72 glass-card p-3 z-50"
              >
                <p className="text-xs font-semibold text-foreground mb-2">Notifications</p>
                <div className="space-y-2">
                  <motion.div initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1 }} className="p-2 rounded-lg bg-destructive/5 border border-destructive/10">
                    <p className="text-xs font-medium text-destructive">🚨 Emergency Alert</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Patient P-1001 flagged as critical</p>
                  </motion.div>
                  <motion.div initial={{ x: -10, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="p-2 rounded-lg bg-secondary">
                    <p className="text-xs font-medium text-foreground">Queue Updated</p>
                    <p className="text-[11px] text-muted-foreground mt-0.5">Your position changed to #3</p>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setShowProfile(!showProfile); setShowNotif(false); }}
            className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-secondary transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center ring-2 ring-primary/20">
              <User className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="text-xs font-medium text-foreground hidden sm:inline">
              {role === "patient" ? "Robert Kim" : "Dr. Sarah Chen"}
            </span>
            <motion.div animate={{ rotate: showProfile ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="w-3 h-3 text-muted-foreground" />
            </motion.div>
          </motion.button>
          <AnimatePresence>
            {showProfile && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="absolute right-0 top-10 w-48 glass-card p-2 z-50"
              >
                {["Profile", "Settings", "Logout"].map((item, i) => (
                  <motion.button
                    key={item}
                    onClick={() => {
                        if (item === "Logout") handleLogout();
                        if (item === "Settings") navigate("/settings");
                        setShowProfile(false);
                    }}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="w-full text-left px-3 py-2 text-xs text-foreground hover:bg-secondary rounded-lg transition-all hover:translate-x-1"
                  >
                    {item}
                  </motion.button>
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
