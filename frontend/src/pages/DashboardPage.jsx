import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useExpenses } from "../context/ExpenseContext";
import StatCard from "../components/StatCard";
import Button from "../components/Button";
import ExpenseChart from "../components/ExpenseChart";
import Skeleton from "../components/Skeleton";

const CATEGORY_COLORS = {
  "Food & Dining": "text-aurora-pink bg-aurora-pink/10",
  Electronics: "text-aurora-blue bg-aurora-blue/10",
  Transport: "text-aurora-purple bg-aurora-purple/10",
  Accommodation: "text-aurora-teal bg-aurora-teal/10",
  Subscriptions: "text-slate-primary bg-white/10",
  Healthcare: "text-amber-400 bg-amber-400/10",
  Shopping: "text-rose-400 bg-rose-400/10",
};

const DashboardPage = () => {
  const { user } = useAuth();
  const { expenses, totalExpenses, monthlyExpenses, loading } = useExpenses();
  const navigate = useNavigate();

  const recentExpenses = expenses.slice(0, 5);
  const categories = [...new Set(expenses.map((e) => e.category))];
  const pendingCount = expenses.filter((e) => e.status === "pending").length;
  const duplicateCount = expenses.filter((e) => e.is_duplicate).length;
  const totalGST = expenses.reduce((sum, e) => sum + (e.total_gst || 0), 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div className="animate-fade-up">
          <p className="text-aurora-blue text-sm font-medium mb-1 drop-shadow-[0_0_8px_rgba(72,202,228,0.5)]">
            Welcome back
          </p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            {user?.name || "User"}
          </h1>
        </div>
        <div className="animate-fade-up" style={{ animationDelay: "100ms" }}>
          <Button
            onClick={() => navigate("/upload")}
            icon={
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            }
          >
            Upload Receipt
          </Button>
        </div>
      </div>

      {/* Duplicate Alert Banner */}
      {duplicateCount > 0 && (
        <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 animate-fade-in flex items-center justify-between">
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 flex-shrink-0 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <p className="font-medium text-sm">
              We found {duplicateCount} potential duplicate {duplicateCount === 1 ? 'receipt' : 'receipts'}.
            </p>
          </div>
          <button onClick={() => navigate('/expenses')} className="text-xs font-semibold px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 rounded-lg text-amber-300 transition-colors">
            Review
          </button>
        </div>
      )}

      {/* Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {loading ? (
          [...Array(5)].map((_, i) => <Skeleton key={i} variant="card" style={{ animationDelay: `${i * 100}ms` }} />)
        ) : (
          <>
            <StatCard
              label="Total Spent"
              value={`₹${totalExpenses.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`}
              sub="+12.5%"
              hoverGlow="aurora-pink"
              delay={0}
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              label="Monthly"
              value={`₹${monthlyExpenses.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`}
              sub="March"
              hoverGlow="aurora-blue"
              delay={100}
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
            />
            <StatCard
              label="Categories"
              value={categories.length}
              sub={`${expenses.length} receipts`}
              hoverGlow="aurora-purple"
              delay={200}
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              }
            />
            <StatCard
              label="Pending Review"
              value={pendingCount}
              sub="Requires action"
              hoverGlow="aurora-teal"
              delay={300}
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
            <StatCard
              label="Total GST"
              value={`₹${totalGST.toLocaleString("en-IN", { minimumFractionDigits: 2 })}`}
              sub="Paid in taxes"
              hoverGlow="aurora-pink"
              delay={400}
              icon={
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 14l6-6m-5.5.5h.01m4.99 5h.01M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z" />
                </svg>
              }
            />
          </>
        )}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Charts Section */}
        <div className="lg:col-span-2 space-y-6 animate-fade-up" style={{ animationDelay: "400ms" }}>
          <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-display font-bold text-white tracking-tight">Overview</h2>
              <div className="bg-white/5 p-1 rounded-lg flex border border-white/10">
                <button className="px-3 py-1.5 text-xs font-medium rounded-md bg-white/10 text-white shadow-sm">Pie</button>
                <button className="px-3 py-1.5 text-xs font-medium rounded-md text-slate-muted hover:text-white transition-colors">Bar</button>
              </div>
            </div>
            {loading ? (
              <Skeleton variant="rectangle" className="h-64" />
            ) : (
              <ExpenseChart expenses={expenses} type="pie" />
            )}
          </div>
        </div>

        {/* Recent Transactions List */}
        <div className="lg:col-span-1 space-y-6 animate-fade-up" style={{ animationDelay: "500ms" }}>
          <div className="glass-panel p-6 flex flex-col h-full">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-display font-bold text-white tracking-tight">Recent</h2>
              <button onClick={() => navigate('/expenses')} className="text-aurora-blue hover:text-aurora-pink transition-colors text-sm font-medium">View All</button>
            </div>
            
            <div className="flex-1 space-y-4">
              {loading ? (
                [...Array(5)].map((_, i) => <Skeleton key={i} variant="text" className="h-12" />)
              ) : recentExpenses.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-muted py-8">
                  <svg className="w-12 h-12 mb-3 opacity-20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-sm">No expenses yet</p>
                </div>
              ) : (
                recentExpenses.map((expense) => (
                  <div key={expense.id} className="flex items-center gap-3 group cursor-pointer">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 font-display font-bold text-sm transition-transform group-hover:scale-110 ${CATEGORY_COLORS[expense.category] || "bg-white/10 text-white"}`}>
                      {expense.category[0]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate group-hover:text-aurora-blue transition-colors">{expense.vendor}</p>
                      <p className="text-slate-muted text-xs truncate">{expense.date}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white text-sm font-bold font-mono">₹{expense.amount}</p>
                      <span className={`inline-block px-2 py-0.5 mt-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider ${expense.status === 'verified' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                        {expense.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <Button variant="secondary" fullWidth className="mt-6" onClick={() => navigate("/upload")}>
              Scan new receipt
            </Button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardPage;
