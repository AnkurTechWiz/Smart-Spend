import React from "react";

const variants = {
  primary: "bg-gradient-to-r from-aurora-purple to-aurora-blue text-white shadow-glass-glow hover:shadow-[0_0_30px_rgba(157,78,221,0.5)] border-0",
  secondary: "bg-white/5 border border-white/10 text-white hover:bg-white/10 hover:border-white/20",
  danger: "bg-rose-500/10 border border-rose-500/20 text-rose-400 hover:bg-rose-500/20 hover:border-rose-500/40",
  ghost: "bg-transparent text-slate-muted hover:text-white hover:bg-white/5",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base font-bold",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  icon,
  loading = false,
  fullWidth = false,
  ...props
}) => {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 rounded-xl font-display font-medium
        transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none relative overflow-hidden group
        ${variants[variant]}
        ${sizes[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      disabled={loading}
      {...props}
    >
      {/* Light sweep effect */}
      {variant === 'primary' && (
        <div className="absolute inset-0 -translate-x-[150%] skew-x-[-30deg] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[sweep_1.5s_ease-in-out]"></div>
      )}
      
      {loading && (
        <svg
          className="animate-spin h-4 w-4 text-current"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
      )}
      {!loading && icon && <span className="relative z-10">{icon}</span>}
      <span className="relative z-10">{children}</span>

      <style jsx>{`
        @keyframes sweep {
          100% {
            transform: translateX(150%) skewX(-30deg);
          }
        }
      `}</style>
    </button>
  );
};

export default Button;
