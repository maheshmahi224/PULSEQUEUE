/**
 * Shared Settings Page
 * Used by both Doctor and Patient panels.
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { Moon, Sun, Bell, Shield, Smartphone } from "lucide-react";
import { useTheme } from "next-themes";
import DashboardLayout from "@/components/DashboardLayout";

const SettingsItem = ({ icon: Icon, title, description, checked, onChange, isToggle = true }) => (
  <div className="flex items-center justify-between p-4 bg-card rounded-xl border border-border shadow-sm">
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div>
        <h4 className="font-medium text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
    {isToggle && (
      <button 
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${checked ? 'bg-primary' : 'bg-secondary'}`}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${checked ? 'translate-x-6' : 'translate-x-1'}`} />
      </button>
    )}
  </div>
);

const Settings = () => {
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [smsAuth, setSmsAuth] = useState(false);
  const isDark = theme === "dark";

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Platform Settings</h1>
          <p className="text-muted-foreground">Manage your account preferences, notifications, and security settings.</p>
        </div>

        <div className="grid gap-6">
          <section className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-border pb-2">Appearance</h3>
            <SettingsItem 
              icon={isDark ? Moon : Sun}
              title="Dark Mode"
              description="Switch between light and dark themes for the dashboard."
              checked={isDark}
              onChange={(checked) => setTheme(checked ? 'dark' : 'light')}
            />
          </section>

          <section className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-border pb-2">Notifications</h3>
            <SettingsItem 
              icon={Bell}
              title="Push Notifications"
              description="Receive alerts about queue updates and priority changes."
              checked={notifications}
              onChange={setNotifications}
            />
          </section>

          <section className="space-y-4">
            <h3 className="text-lg font-semibold border-b border-border pb-2">Security</h3>
            <SettingsItem 
              icon={Smartphone}
              title="Two-Factor Authentication"
              description="Require an SMS code when logging into your account."
              checked={smsAuth}
              onChange={setSmsAuth}
            />
            <SettingsItem 
              icon={Shield}
              title="Data Sharing"
              description="Allow AI processing of your anonymized medical data."
              checked={true}
              onChange={() => {}}
            />
          </section>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Settings;
