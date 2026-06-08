import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Button from "../components/Button";
import Input from "../components/Input";
import { Navigate, Link } from "react-router-dom";

const SignupPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { signup, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      setError("");
      const res = await signup(name, email, password);
      if (res && !res.success) {
         setError(res.error || "Failed to create account. Please try again.");
      } else {
         setSuccess(true);
      }
    } catch (err) {
      setError("Failed to create account. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background relative overflow-hidden px-4">
        {/* Background Aurora Mesh */}
        <div className="absolute inset-0 bg-mesh-glow opacity-40 animate-aurora-shift pointer-events-none"></div>

        {/* Decorative Orbs */}
        <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-aurora-purple/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-[20%] right-[20%] w-[500px] h-[500px] bg-aurora-blue/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none animate-[pulseSlow_6s_infinite]"></div>

        <div className="glass-panel w-full max-w-md p-8 md:p-10 relative z-10 animate-scale-in text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-500 to-emerald-400 shadow-glass-glow mb-6 overflow-hidden relative">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 className="text-2xl font-display font-bold text-white tracking-tight mb-4">Account Created!</h2>
          <p className="text-slate-muted text-sm font-body mb-8">Your account has been successfully created. You can now sign in.</p>
          <Link to="/login">
            <Button variant="primary" fullWidth size="lg" className="text-base">
              Go to Sign In
            </Button>
          </Link>
        </div>
      </div>
    );
  }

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
          <h1 className="text-3xl font-display font-bold text-white tracking-tight mb-2">Create Account</h1>
          <p className="text-slate-muted text-sm font-body">Join SmartSpend to manage your expenses.</p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm text-center animate-fade-in shadow-[0_0_15px_rgba(244,63,94,0.2)]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="name"
            type="text"
            label="Full Name"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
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
          
          <Button type="submit" variant="primary" fullWidth size="lg" loading={loading} className="mt-2 text-base">
            Sign Up
          </Button>
          
          <p className="text-center text-xs text-slate-muted mt-6">
            Already have an account? <Link to="/login" className="text-aurora-blue hover:text-aurora-pink hover:underline font-medium transition-colors">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;
