module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Inter", "system-ui", "sans-serif"],
      display: ["'Space Grotesk'", "Inter", "sans-serif"],
      mono: ["'JetBrains Mono'", "ui-monospace", "monospace"],
    },
    extend: {
      colors: {
        ink: {
          950: "#05060a",
          900: "#0a0c13",
          850: "#0f121b",
          800: "#141826",
          700: "#1c2233",
          600: "#283047",
        },
        mist: { 100: "#eef1f8", 300: "#b3bacb", 500: "#757e95" },
        // Signature aurora palette: volt lime → cyan → violet → rose
        lime: { 300: "#e4ff8f", 400: "#c8f73a", 500: "#a6e01c" },
        cyan: { 300: "#8ef2fb", 400: "#2ee6f5", 500: "#0cc5d6" },
        violet: { 300: "#c4b5fd", 400: "#a78bfa", 500: "#8b5cf6" },
        rose: { 300: "#fda4cf", 400: "#f472b6", 500: "#ec4899" },
      },
      opacity: { 15: "0.15", 35: "0.35" },
      animation: {
        marquee: "marquee 32s linear infinite",
        "marquee-rev": "marquee 32s linear infinite reverse",
        blink: "blink 1s step-end infinite",
        float: "float 6s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        aurora: "aurora 18s ease-in-out infinite",
        gradient: "gradient 6s ease infinite",
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        blink: { "50%": { opacity: 0 } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-10px)" } },
        aurora: {
          "0%,100%": { transform: "translate(0,0) scale(1)" },
          "33%": { transform: "translate(8%,-6%) scale(1.15)" },
          "66%": { transform: "translate(-6%,6%) scale(0.92)" },
        },
        gradient: { "0%,100%": { backgroundPosition: "0% 50%" }, "50%": { backgroundPosition: "100% 50%" } },
      },
    },
  },
  plugins: [],
};
