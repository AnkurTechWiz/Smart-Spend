import React, { useState } from "react";

const Tooltip = ({ content, children, position = "top" }) => {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: "bottom-full left-1/2 transform -translate-x-1/2 mb-2",
    bottom: "top-full left-1/2 transform -translate-x-1/2 mt-2",
    left: "right-full top-1/2 transform -translate-y-1/2 mr-2",
    right: "left-full top-1/2 transform -translate-y-1/2 ml-2",
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div
          className={`absolute z-50 px-3 py-2 text-sm text-white bg-[#111118] border border-[rgba(255,255,255,0.1)] rounded-lg shadow-lg whitespace-nowrap animate-scale-in ${positionClasses[position]}`}
        >
          {content}
          <div
            className={`absolute w-2 h-2 bg-[#111118] border-transparent transform rotate-45 ${
              position === "top"
                ? "top-full left-1/2 -translate-x-1/2 -mt-1 border-t border-l"
                : position === "bottom"
                ? "bottom-full left-1/2 -translate-x-1/2 -mb-1 border-b border-r"
                : position === "left"
                ? "left-full top-1/2 -translate-y-1/2 -ml-1 border-l border-t"
                : "right-full top-1/2 -translate-y-1/2 -mr-1 border-r border-b"
            }`}
          />
        </div>
      )}
    </div>
  );
};

export default Tooltip;