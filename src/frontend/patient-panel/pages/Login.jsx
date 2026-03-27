/**
 * Patient Panel — Redesigned Card-Style Login
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Activity, ShieldCheck, HeartPulse } from "lucide-react";

import { loginPatient, setPatientToken } from "../services/api";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("patient@pulsequeue.com"); // Pre-filled for demo
  const [password, setPassword] = useState("patient123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await loginPatient(email, password);
      if (data.role !== "patient") throw new Error("Unauthorized role");
      setPatientToken(data.access_token);
      localStorage.setItem("patient_id", data.user_id);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to login. Please check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-zinc-50 dark:bg-zinc-950">
      
      {/* Dynamic Animated Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-multiply" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-white/20 dark:border-zinc-800/50 p-8 sm:p-10">
          
          <div className="flex justify-center mb-8">
            <motion.div 
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.6 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/30"
            >
              <HeartPulse className="w-8 h-8 text-white" />
            </motion.div>
          </div>
          
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 mb-2">
              Welcome Back
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm flex items-center justify-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Fast, secure AI triage
            </p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-3.5 mb-6 text-sm text-red-600 bg-red-100 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-center font-medium">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-wider text-zinc-500 dark:text-zinc-400 uppercase ml-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="patient@pulsequeue.com"
                className="w-full h-12 px-4 rounded-xl bg-zinc-100 dark:bg-zinc-950/50 border-0 ring-1 ring-zinc-200 dark:ring-zinc-800 focus:ring-2 focus:ring-blue-500 text-sm transition-all outline-none"
                required
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-wider text-zinc-500 dark:text-zinc-400 uppercase ml-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-12 px-4 rounded-xl bg-zinc-100 dark:bg-zinc-950/50 border-0 ring-1 ring-zinc-200 dark:ring-zinc-800 focus:ring-2 focus:ring-blue-500 text-sm transition-all outline-none"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full h-12 mt-4 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center disabled:opacity-70"
            >
              {loading ? (
                 <Activity className="w-5 h-5 animate-spin" />
              ) : (
                "Access Patient Portal"
              )}
            </motion.button>
          </form>

          <div className="mt-8 text-center border-t border-zinc-200 dark:border-zinc-800 pt-6">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Need an account?{" "}
              <a href="/register" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                Register here
              </a>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
