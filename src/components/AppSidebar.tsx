import { useRole } from "@/context/RoleContext";
import { NavLink as RouterNavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard, FileText, ClipboardList, ListOrdered, MessageSquare, Settings,
  Users, AlertTriangle, BarChart3, FileBarChart, Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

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
  const links = role === "patient" ? patientLinks : doctorLinks;

  return (
    <aside className="w-56 lg:w-60 border-r border-border bg-card/50 backdrop-blur-sm flex flex-col flex-shrink-0 hidden md:flex">
      <div className="p-4">
        <p className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground mb-3">
          {role === "patient" ? "Patient Panel" : "Doctor Panel"}
        </p>
      </div>
      <nav className="flex-1 px-3 space-y-0.5">
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          return (
            <RouterNavLink
              key={link.to + link.label}
              to={link.to}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <link.icon className="w-4 h-4" />
              {link.label}
            </RouterNavLink>
          );
        })}
      </nav>
      <div className="p-4 border-t border-border">
        <div className="glass-card p-3">
          <p className="text-[11px] font-semibold text-foreground">Need Help?</p>
          <p className="text-[10px] text-muted-foreground mt-1">Contact support 24/7</p>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
