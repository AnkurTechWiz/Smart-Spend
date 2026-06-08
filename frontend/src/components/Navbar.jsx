import React from "react";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user } = useAuth();
  
  return (
    <header className="px-4 md:px-8 py-4 flex items-center justify-end">
      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="hidden md:flex relative group">
          <div className="absolute inset-y-0 left-3 flex items-center flex-pointer-events-none">
            <svg className="w-4 h-4 text-slate-muted group-focus-within:text-aurora-blue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Search expenses..."
            className="bg-white/5 border border-white/10 text-white text-sm rounded-full pl-10 pr-4 py-2 focus:outline-none focus:border-aurora-blue/50 focus:bg-white/10 transition-all w-64 backdrop-blur-md"
          />
        </div>

        {/* Notifs */}
        <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-muted hover:text-white hover:bg-white/10 transition-all relative">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-aurora-pink rounded-full shadow-[0_0_8px_rgba(255,93,143,0.8)]"></span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 pl-2 border-l border-white/10 ml-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white leading-tight">{user?.name || "User"}</p>
            <p className="text-xs text-slate-muted leading-tight">{user?.email || "user@example.com"}</p>
          </div>
          <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-r from-aurora-blue via-aurora-purple to-aurora-pink shadow-glass-glow cursor-pointer hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden relative">
              <span className="font-display font-bold text-white text-sm relative z-10">{user?.name?.charAt(0) || "U"}</span>
              <div className="absolute inset-0 bg-white/10"></div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
