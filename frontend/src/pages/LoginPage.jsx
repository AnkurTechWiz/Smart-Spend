import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import { Navigate, Link } from "react-router-dom";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      await login(email, password);
    } catch (err) {
      setError("Failed to sign in. Please check your credentials.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden px-4">
      {/* Background Aurora Mesh */}
      <div className="absolute inset-0 bg-mesh-glow opacity-40 animate-aurora-shift pointer-events-none"></div>

      {/* Decorative Orbs */}
      <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-aurora-purple/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
      <div className="absolute bottom-[20%] right-[20%] w-[500px] h-[500px] bg-aurora-blue/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-[pulseSlow_6s_infinite]"></div>

      <div className="glass-panel w-full max-w-md p-8 md:p-10 relative z-10 animate-scale-in">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-aurora-purple to-aurora-blue shadow-glass-glow mb-6 overflow-hidden relative">
            <div className="absolute inset-0 bg-white opacity-20 mix-blend-overlay"></div>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <h1 className="text-3xl font-display font-bold text-white tracking-tight mb-2">SmartSpend</h1>
          <p className="text-slate-muted text-sm font-body">Sign in to manage your AI extracted receipts.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm text-center animate-fade-in shadow-[0_0_15px_rgba(244,63,94,0.2)]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="email"
            type="email"
            label="Email Address"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            id="password"
            type="password"
            label="Password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          
          <div className="flex items-center justify-between pb-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="w-4 h-4 rounded border-white/20 bg-white/5 text-aurora-blue focus:ring-aurora-blue focus:ring-offset-background transition-all" />
              <span className="text-xs text-slate-muted group-hover:text-white transition-colors">Remember me</span>
            </label>
            <a href="#" className="text-xs text-aurora-blue hover:text-aurora-pink hover:underline transition-colors focus:outline-none">
              Forgot password?
            </a>
          </div>

          <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} className="mt-2 text-base">
            Sign In
          </Button>
          
          <p className="text-center text-xs text-slate-muted mt-6">
            Don't have an account? <Link to="/signup" className="text-aurora-blue hover:text-aurora-pink hover:underline font-medium transition-colors">Sign up</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
