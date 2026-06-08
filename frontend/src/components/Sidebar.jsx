import React, { useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navItems = [
    {
      path: "/dashboard",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="3" width="7" height="7" rx="1.5" />
          <rect x="14" y="14" width="7" height="7" rx="1.5" />
          <rect x="3" y="14" width="7" height="7" rx="1.5" />
        </svg>
      ),
      label: "Dashboard",
    },
    {
      path: "/expenses",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
        </svg>
      ),
      label: "Expenses",
    },
    {
      path: "/upload",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      ),
      label: "Upload receipt",
    },
    {
      path: "/chat",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
      label: "AI Chatbot",
    },
  ];

  return (
    <aside className="glass-panel w-64 h-full flex flex-col py-6 px-4">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-aurora-purple to-aurora-blue flex items-center justify-center shadow-glass-glow flex-shrink-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-white opacity-20 mix-blend-overlay"></div>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
          </svg>
        </div>
        <span className="font-display font-bold text-xl tracking-tight text-white">SmartSpend</span>
      </div>

      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname.startsWith(item.path);
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={(`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 relative group overflow-hidden `) + (isActive ? "text-white bg-white/10" : "text-slate-muted hover:text-white hover:bg-white/5")}
            >
              {isActive && (
                <div className="absolute inset-0 bg-gradient-to-r from-aurora-blue/20 to-transparent pointer-events-none"></div>
              )}
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-aurora-blue rounded-r-md shadow-[0_0_10px_rgba(72,202,228,0.8)]"></div>
              )}
              <div className={`relative z-10 ${isActive ? 'text-aurora-blue' : 'text-slate-muted group-hover:text-white transition-colors'}`}>
                {item.icon}
              </div>
              <span className="font-body font-medium text-sm relative z-10">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="mt-auto px-2">
        <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-4 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-16 h-16 bg-aurora-purple/20 blur-xl rounded-full"></div>
          <h4 className="text-white text-xs font-semibold mb-1 relative z-10">Pro Upgrade</h4>
          <p className="text-slate-muted text-[10px] mb-3 relative z-10">Get unlimited receipts scanning.</p>
          <button className="w-full py-2 bg-gradient-to-r from-aurora-purple to-aurora-pink rounded-lg text-white text-xs font-bold shadow-glass-glow hover:scale-105 transition-transform">
            Upgrade
          </button>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-3 text-slate-muted hover:text-white rounded-xl hover:bg-white/5 transition-all text-sm font-medium"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <polyline points="16 17 21 12 16 7" />
            <line x1="21" y1="12" x2="9" y2="12" />
          </svg>
          Sign out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
