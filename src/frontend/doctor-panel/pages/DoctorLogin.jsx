/**
 * Doctor Panel — Redesigned Card-Style Login
 */
import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Command, Lock, Stethoscope } from "lucide-react";

import { loginDoctor, setDoctorToken } from "../services/doctorApi";

const DoctorLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("doctor@pulsequeue.com"); // Pre-filled for demo
  const [password, setPassword] = useState("doctor123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const data = await loginDoctor(email, password);
      if (data.role !== "doctor") throw new Error("Unauthorized role");
      setDoctorToken(data.access_token);
      localStorage.setItem("doctor_id", data.user_id);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Failed to authenticate clinical credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-zinc-950">
      
      {/* Tech/Medical Dark Background Pattern */}
      <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-zinc-950/80 to-zinc-950" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="bg-zinc-900/90 backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_-12px_rgba(79,70,229,0.3)] border border-white/5 p-8 sm:p-12 relative overflow-hidden">
          
          {/* Subtle top glare */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-indigo-400">
              <Stethoscope className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-white m-0 leading-none">
                Clinical Access
              </h1>
              <p className="text-zinc-400 text-xs mt-1.5 font-mono uppercase tracking-widest flex items-center gap-1">
                <Lock className="w-3 h-3" /> Secure Gateway
              </p>
            </div>
          </div>

          {error && (
            <div className="p-4 mb-6 text-sm text-red-400 bg-red-950/50 border border-red-900/50 rounded-xl font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Provider ID / Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="dr.name@hospital.org"
                className="w-full h-12 px-4 rounded-xl bg-zinc-950/50 border border-zinc-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-zinc-100 text-sm transition-all font-mono outline-none placeholder:text-zinc-700"
                required
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">Security Token</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full h-12 px-4 rounded-xl bg-zinc-950/50 border border-zinc-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-zinc-100 text-sm transition-all font-mono outline-none placeholder:text-zinc-700"
                required
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="w-full h-14 mt-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Command className="w-5 h-5" />
              {loading ? "Verifying Keys..." : "Authenticate Session"}
            </motion.button>
          </form>

          <p className="text-[11px] text-center text-zinc-500 mt-10 font-mono">
            PulseQueue Internal Network &middot; Unauthorized access is audited and monitored strictly.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default DoctorLogin;
