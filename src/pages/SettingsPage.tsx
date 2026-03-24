import DashboardLayout from "@/components/DashboardLayout";
import { Settings as SettingsIcon } from "lucide-react";

const SettingsPage = () => {
  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <SettingsIcon className="w-6 h-6 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        </div>

        <div className="space-y-4">
          {[
            { title: "Profile", desc: "Update your personal information" },
            { title: "Notifications", desc: "Configure alert preferences" },
            { title: "Privacy", desc: "Manage data sharing settings" },
            { title: "Accessibility", desc: "Adjust display and interaction preferences" },
          ].map((s) => (
            <div key={s.title} className="glass-card p-5 flex items-center justify-between cursor-pointer hover:shadow-md transition-all">
              <div>
                <h3 className="font-semibold text-foreground text-sm">{s.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{s.desc}</p>
              </div>
              <span className="text-muted-foreground">→</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
