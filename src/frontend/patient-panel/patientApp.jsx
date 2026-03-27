import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ReportSymptoms from "./pages/ReportSymptoms";
import QueueStatus from "./pages/QueueStatus";
import DoctorNotes from "./pages/DoctorNotes";
import Settings from "./pages/Settings";
import Reports from "./pages/Reports";

const queryClient = new QueryClient();

// Simple PrivateRoute wrapper checking for patient JWT
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("patient_token");
  if (!token) return <Navigate to="/login" replace />;
  return children;
};

const PatientApp = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <TooltipProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Private Routes */}
              <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
              <Route path="/report-symptoms" element={<PrivateRoute><ReportSymptoms /></PrivateRoute>} />
              <Route path="/queue-status" element={<PrivateRoute><QueueStatus /></PrivateRoute>} />
              <Route path="/reports" element={<PrivateRoute><Reports /></PrivateRoute>} />
              <Route path="/doctor-notes" element={<PrivateRoute><DoctorNotes /></PrivateRoute>} />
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

export default PatientApp;
