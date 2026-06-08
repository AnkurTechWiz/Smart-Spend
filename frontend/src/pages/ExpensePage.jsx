import React, { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import Button from "../components/Button";
import Skeleton from "../components/Skeleton";

const CATEGORY_COLORS = {
  "Food & Dining": "text-aurora-pink bg-aurora-pink/10 border-aurora-pink/20",
  Electronics: "text-aurora-blue bg-aurora-blue/10 border-aurora-blue/20",
  Transport: "text-aurora-purple bg-aurora-purple/10 border-aurora-purple/20",
  Accommodation: "text-aurora-teal bg-aurora-teal/10 border-aurora-teal/20",
  Subscriptions: "text-slate-primary bg-white/10 border-white/20",
  Healthcare: "text-amber-400 bg-amber-400/10 border-amber-400/20",
  Shopping: "text-rose-400 bg-rose-400/10 border-rose-400/20",
};

const ExpensePage = () => {
  const { expenses, loading, deleteExpense } = useExpenses();
  const [filter, setFilter] = useState("all");

  const filteredExpenses = filter === "all" 
    ? expenses 
    : filter === "duplicates"
    ? expenses.filter(e => e.is_duplicate)
    : expenses.filter(e => e.status === filter);

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-2">
        <div>
          <h1 className="font-display text-3xl font-bold text-white tracking-tight">Transactions</h1>
          <p className="text-slate-muted mt-1 text-sm">View and manage all your extracted receipt data.</p>
        </div>
        
        <div className="flex p-1 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === 'all' ? 'bg-white/10 text-white shadow-sm' : 'text-slate-muted hover:text-white'}`}
          >
            All
          </button>
          <button 
            onClick={() => setFilter('verified')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === 'verified' ? 'bg-emerald-500/20 text-emerald-400 shadow-sm' : 'text-slate-muted hover:text-white'}`}
          >
            Verified
          </button>
          <button 
            onClick={() => setFilter('pending')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === 'pending' ? 'bg-rose-500/20 text-rose-400 shadow-sm' : 'text-slate-muted hover:text-white'}`}
          >
            Pending
          </button>
          <button 
            onClick={() => setFilter('duplicates')}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === 'duplicates' ? 'bg-amber-500/20 text-amber-400 shadow-sm' : 'text-slate-muted hover:text-white'}`}
          >
            Duplicates
          </button>
        </div>
      </div>

      <div className="glass-panel overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="px-6 py-4 text-xs font-semibold text-slate-muted uppercase tracking-wider">Vendor</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-muted uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-muted uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-muted uppercase tracking-wider text-right">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-muted uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 text-xs font-semibold text-slate-muted uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                [...Array(6)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan="6" className="px-6 py-4">
                      <Skeleton variant="text" className="h-8 w-full bg-white/5" />
                    </td>
                  </tr>
                ))
              ) : filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center text-slate-muted">
                    No transactions found.
                  </td>
                </tr>
              ) : (
                filteredExpenses.map((expense, index) => (
                  <tr 
                    key={expense.id} 
                    className="hover:bg-white/5 transition-colors group animate-slide-up"
                    style={{ animationDelay: `${index * 50}ms`, animationFillMode: "both" }}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-display ${CATEGORY_COLORS[expense.category] || "bg-white/10 text-white"}`}>
                          {expense.vendor.charAt(0)}
                        </div>
                        <div className="flex flex-col">
                          <span className="font-medium text-white group-hover:text-aurora-teal transition-colors flex items-center gap-2">
                            {expense.vendor}
                            {expense.has_gst && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-bold bg-aurora-purple/30 text-aurora-pink ml-1">GST</span>
                            )}
                            {expense.is_duplicate && (
                              <span title="Potential Duplicate" className="flex items-center justify-center w-4 h-4 rounded-full bg-amber-500/20 text-amber-400">
                                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                </svg>
                              </span>
                            )}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-block px-2.5 py-1 text-xs font-semibold rounded-md border ${CATEGORY_COLORS[expense.category] || "border-white/20 text-slate-muted"}`}>
                        {expense.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-secondary">
                      {expense.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="font-mono font-bold text-white">₹{expense.amount.toFixed(2)}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-full ${expense.status === 'verified' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'}`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${expense.status === 'verified' ? 'bg-emerald-400' : 'bg-rose-400 animate-pulse'}`}></span>
                        {expense.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                      <button 
                        onClick={() => deleteExpense(expense.id)}
                        className="text-slate-muted hover:text-rose-400 transition-colors p-2 rounded-lg hover:bg-white/10"
                        title="Delete record"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ExpensePage;
