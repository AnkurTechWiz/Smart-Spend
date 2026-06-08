/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Outfit'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      colors: {
        background: "#030305",
        surface: "rgba(255, 255, 255, 0.03)",
        glass: "rgba(15, 15, 25, 0.5)",
        aurora: {
          purple: "#9D4EDD",
          pink: "#FF5D8F",
          blue: "#48CAE4",
          teal: "#06D6A0",
        },
        slate: {
          primary: "#F8F9FA",
          secondary: "#ADB5BD",
          muted: "#6C757D",
        },
      },
      backgroundImage: {
        'mesh-glow': "radial-gradient(circle at 50% -20%, rgba(157, 78, 221, 0.15), transparent 60%), radial-gradient(circle at 100% 50%, rgba(72, 202, 228, 0.1), transparent 50%), radial-gradient(circle at 0% 100%, rgba(255, 93, 143, 0.1), transparent 50%)",
        'glass-gradient': "linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.01) 100%)",
      },
      boxShadow: {
        glass: "0 8px 32px 0 rgba(0, 0, 0, 0.3)",
        "glass-sm": "0 4px 16px 0 rgba(0, 0, 0, 0.2)",
        "glass-glow": "0 0 20px 0 rgba(157, 78, 221, 0.3)",
        "inner-light": "inset 0 1px 0 0 rgba(255, 255, 255, 0.1)",
      },
      backdropBlur: {
        md: '8px',
        lg: '16px',
        xl: '24px',
      },
      animation: {
        "fade-up": "fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "scale-in": "scaleIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "aurora-shift": "auroraShift 15s ease infinite alternate",
        "pulse-slow": "pulseSlow 4s ease-in-out infinite",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.95)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        auroraShift: {
          "0%": { backgroundPosition: "0% 0%" },
          "100%": { backgroundPosition: "100% 100%" },
        },
        pulseSlow: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        }
      },
    },
  },
  plugins: [],
};
