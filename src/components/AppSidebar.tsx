import { useRole } from "@/context/RoleContext";
import { NavLink as RouterNavLink, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, FileText, ClipboardList, ListOrdered, MessageSquare, Settings,
  Users, AlertTriangle, BarChart3, FileBarChart, Activity, Sparkles, LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const patientLinks = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/report-symptoms", label: "Report Symptoms", icon: ClipboardList },
  { to: "/my-reports", label: "My Reports", icon: FileText },
  { to: "/queue-status", label: "Queue Status", icon: ListOrdered },
  { to: "/doctor-notes", label: "Doctor Notes", icon: MessageSquare },
  { to: "/settings", label: "Settings", icon: Settings },
];

const doctorLinks = [
  { to: "/", label: "Patient Queue", icon: Users },
  { to: "/high-priority", label: "High Priority", icon: AlertTriangle },
  { to: "/all-patients", label: "All Patients", icon: Activity },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/reports", label: "Reports", icon: FileBarChart },
  { to: "/settings", label: "Settings", icon: Settings },
];

const AppSidebar = () => {
  const { role } = useRole();
  const location = useLocation();
  const navigate = useNavigate();
  const links = role === "patient" ? patientLinks : doctorLinks;

  const handleLogout = () => {
    localStorage.removeItem("patient_token");
    localStorage.removeItem("doctor_token");
    localStorage.clear();
    navigate("/login");
  };

  return (
    <aside className="w-56 lg:w-60 border-r border-border bg-card/50 backdrop-blur-sm flex flex-col flex-shrink-0 hidden md:flex">
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-3">
          {role === "patient" ? "Patient Panel" : "Doctor Panel"}
        </p>
      </div>
      <nav className="flex-1 px-3 space-y-0.5">
        {links.map((link, i) => {
          const isActive = location.pathname === link.to;
          return (
            <motion.div
              key={link.to + link.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 25 }}
            >
              <RouterNavLink
                to={link.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 relative group",
                  isActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full gradient-bg"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <motion.div whileHover={{ scale: 1.15, rotate: 5 }} transition={{ type: "spring", stiffness: 400 }}>
                  <link.icon className="w-4 h-4" />
                </motion.div>
                <span className="group-hover:translate-x-0.5 transition-transform duration-200">{link.label}</span>
                {link.label === "High Priority" && (
                  <span className="ml-auto w-2 h-2 rounded-full bg-destructive animate-pulse" />
                )}
              </RouterNavLink>
            </motion.div>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border space-y-3">
        <motion.button
          whileHover={{ scale: 1.02 }}
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </motion.button>
        
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="glass-card p-3 gradient-border cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <p className="text-[11px] font-semibold text-foreground">AI Triage Active</p>
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">Processing queue in real-time</p>
        </motion.div>
      </div>
    </aside>
  );
};

export default AppSidebar;
