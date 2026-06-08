import React from "react";
import Tooltip from "./Tooltip";

const StatCard = ({ label, value, sub, icon, delay = 0, hoverGlow = "aurora-blue", tooltip }) => {
  const isPositive = sub?.includes("+") || sub?.toLowerCase().includes("up");
  const isNegative = sub?.includes("-") || sub?.toLowerCase().includes("down");

  const glowColorMap = {
    "aurora-blue": "rgba(72, 202, 228, 0.4)",
    "aurora-purple": "rgba(157, 78, 221, 0.4)",
    "aurora-pink": "rgba(255, 93, 143, 0.4)",
    "aurora-teal": "rgba(6, 214, 160, 0.4)",
  };

  const glowColor = glowColorMap[hoverGlow] || glowColorMap["aurora-blue"];

  const content = (
    <div
      className="glass-panel p-5 animate-scale-in group hover:-translate-y-1 transition-all duration-300"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      
      {/* Decorative Blur */}
      <div 
        className="absolute -top-4 -right-4 w-24 h-24 bg-white/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: glowColor }}
      ></div>

      <div className="relative z-10 flex justify-between items-start mb-4">
        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white shadow-sm transition-transform group-hover:scale-110 group-hover:bg-white/10">
          {icon}
        </div>
        {sub && (
          <span
            className={`text-xs font-semibold px-2 py-1 rounded-full ${
              isPositive
                ? "text-emerald-400 bg-emerald-400/10 border border-emerald-400/20"
                : isNegative
                ? "text-rose-400 bg-rose-400/10 border border-rose-400/20"
                : "text-slate-muted bg-white/5 border border-white/10"
            }`}
          >
            {sub}
          </span>
        )}
      </div>

      <div className="relative z-10">
        <h3 className="text-slate-secondary text-sm font-medium mb-1 font-body">{label}</h3>
        <p className="text-white text-2xl md:text-3xl font-display font-bold tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-secondary transition-all">
          {value}
        </p>
      </div>
    </div>
  );

  if (tooltip) {
    return <Tooltip content={tooltip}>{content}</Tooltip>;
  }

  return content;
};

export default StatCard;
