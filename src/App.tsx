import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider } from "@/context/RoleContext";
import Index from "./pages/Index";
import ReportSymptoms from "./pages/ReportSymptoms";
import PredictionResult from "./pages/PredictionResult";
import QueueStatus from "./pages/QueueStatus";
import MyReports from "./pages/MyReports";
import DoctorNotes from "./pages/DoctorNotes";
import HighPriority from "./pages/HighPriority";
import AllPatients from "./pages/AllPatients";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <RoleProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/report-symptoms" element={<ReportSymptoms />} />
            <Route path="/prediction-result" element={<PredictionResult />} />
            <Route path="/queue-status" element={<QueueStatus />} />
            <Route path="/my-reports" element={<MyReports />} />
            <Route path="/doctor-notes" element={<DoctorNotes />} />
            <Route path="/high-priority" element={<HighPriority />} />
            <Route path="/all-patients" element={<AllPatients />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </RoleProvider>
  </QueryClientProvider>
);

export default App;
