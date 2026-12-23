const v = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      sans: ["Inter Tight", "Inter", "system-ui", "sans-serif"],
      mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
    },
    extend: {
      colors: {
        paper: v("paper"),   // page background
        panel: v("panel"),   // raised surfaces
        line: v("line"),     // hairlines
        ink: v("ink"),       // primary text
        muted: v("muted"),   // secondary text
        faint: v("faint"),   // tertiary text
        route: v("route"),   // the one accent
      },
      opacity: { 15: "0.15", 35: "0.35", 45: "0.45", 65: "0.65", 85: "0.85" },
      maxWidth: { page: "1200px" },
      boxShadow: {
        lift: "0 1px 2px rgb(15 23 42 / 0.04), 0 12px 32px -12px rgb(15 23 42 / 0.12)",
      },
    },
  },
  plugins: [],
};
