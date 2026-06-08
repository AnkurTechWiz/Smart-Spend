import React from "react";

const Input = ({ label, error, helperText, className = "", ...props }) => {
  return (
    <div className={`mb-4 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-slate-secondary mb-1.5 font-body">
          {label}
        </label>
      )}
      <div className="relative group">
        <input
          className={`
            w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white font-body text-sm
            transition-all duration-300 backdrop-blur-sm
            focus:outline-none focus:ring-2 focus:ring-aurora-blue/50 focus:border-transparent focus:bg-white/10
            placeholder:text-slate-muted
            ${error ? "border-rose-500/50 focus:ring-rose-500/50" : "hover:border-white/20"}
          `}
          {...props}
        />
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-aurora-blue to-aurora-purple opacity-0 group-focus-within:opacity-20 blur-md transition-opacity -z-10 pointer-events-none"></div>
      </div>
      {(error || helperText) && (
        <p className={`mt-1.5 text-xs ${error ? "text-rose-400" : "text-slate-muted"}`}>
          {error || helperText}
        </p>
      )}
    </div>
  );
};

export default Input;
