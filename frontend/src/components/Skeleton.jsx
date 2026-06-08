import React from "react";

const Skeleton = ({ variant = "rectangle", className = "", style = {} }) => {
  const baseClass = "animate-pulse bg-white/5 rounded-xl overflow-hidden relative";
  
  const variants = {
    rectangle: "h-24 w-full",
    circle: "h-12 w-12 rounded-full",
    text: "h-4 w-3/4 rounded-md",
    title: "h-6 w-1/2 rounded-md",
    card: "h-32 w-full",
    transaction: "h-16 w-full",
  };

  return (
    <div className={`${baseClass} ${variants[variant]} ${className}`} style={style}>
      <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>
    </div>
  );
};

export default Skeleton;