import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Pages
import DoctorLogin from "./pages/DoctorLogin";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientQueue from "./pages/PatientQueue";
import PatientDetails from "./pages/PatientDetails";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

const queryClient = new QueryClient();

// Simple PrivateRoute wrapper checking for doctor JWT
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("doctor_token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

const DoctorApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Route */}
              <Route path="/login" element={<DoctorLogin />} />
              
              {/* Private Routes */}
              <Route path="/dashboard" element={<PrivateRoute><DoctorDashboard /></PrivateRoute>} />
              <Route path="/queue" element={<PrivateRoute><PatientQueue /></PrivateRoute>} />
              <Route path="/patient-details" element={<PrivateRoute><PatientDetails /></PrivateRoute>} />
              <Route path="/analytics" element={<PrivateRoute><Analytics /></PrivateRoute>} />
              <Route path="/reports" element={<PrivateRoute><Reports /></PrivateRoute>} />
              <Route path="/settings" element={<PrivateRoute><Settings /></PrivateRoute>} />
              
              {/* Fallback */}
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default DoctorApp;
