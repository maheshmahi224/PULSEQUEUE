import { useRole } from "@/context/RoleContext";
import PatientDashboard from "@/pages/PatientDashboard";
import DoctorDashboard from "@/pages/DoctorDashboard";

const Index = () => {
  const { role } = useRole();
  return role === "patient" ? <PatientDashboard /> : <DoctorDashboard />;
};

export default Index;
