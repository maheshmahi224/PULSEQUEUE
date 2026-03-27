/**
 * Patient Panel — Register Page (stub)
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { registerPatient, setPatientToken } from "../services/api";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ first_name: '', last_name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await registerPatient(formData);
      setPatientToken(data.access_token);
      localStorage.setItem("patient_id", data.user_id);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to register");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-8 w-full max-w-md gradient-border"
    >
      <h1 className="text-2xl font-bold text-foreground mb-1">
        Create <span className="gradient-text">Account</span>
      </h1>
      <p className="text-sm text-muted-foreground mb-6">
        Register to start your AI-powered triage journey
      </p>

      {error && <div className="p-3 mb-6 text-sm text-destructive bg-destructive/10 rounded-lg">{error}</div>}

      <form onSubmit={handleRegister} className="space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <input required onChange={(e) => setFormData({...formData, first_name: e.target.value})} placeholder="First name" className="input-healthcare" />
          <input required onChange={(e) => setFormData({...formData, last_name: e.target.value})} placeholder="Last name" className="input-healthcare" />
        </div>
        <input required type="email" onChange={(e) => setFormData({...formData, email: e.target.value})} placeholder="Email address" className="input-healthcare w-full" />
        <input required type="tel" onChange={(e) => setFormData({...formData, phone: e.target.value})} placeholder="Phone number" className="input-healthcare w-full" />
        <input required type="password" onChange={(e) => setFormData({...formData, password: e.target.value})} placeholder="Password" className="input-healthcare w-full" />
        <motion.button
          type="submit"
          disabled={loading}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full h-11 gradient-bg text-primary-foreground font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all disabled:opacity-70"
        >
          {loading ? "Registering..." : "Create Account"}
        </motion.button>
      </form>

      <p className="text-xs text-muted-foreground text-center mt-4">
        Already have an account?{" "}
        <Link to="/login" className="text-primary hover:underline">
          Sign In
        </Link>
      </p>
    </motion.div>
  </div>
  );
};

export default Register;
