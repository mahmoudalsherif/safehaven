/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy:  { 50:"#eef2ff",100:"#dde5ff",200:"#bcc9ff",300:"#8fa3ff",400:"#5f77ff",500:"#3a52f5",600:"#2536e8",700:"#1c27d0",800:"#1a23a8",900:"#0d1340",950:"#080c28" },
        steel: { 50:"#f0f4f8",100:"#dce5ee",200:"#b9ccde",300:"#8faec9",400:"#648db2",500:"#4a6f94",600:"#3b5878",700:"#2f4561",800:"#263750",900:"#1a2538" },
        gold:  { 300:"#fcd34d",400:"#fbbf24",500:"#f59e0b",600:"#d97706" },
        slate: { 850:"#172033" },
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body:    ["'Outfit'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      animation: {
        "fade-up":    "fadeUp 0.7s ease forwards",
        "fade-in":    "fadeIn 0.5s ease forwards",
        "float":      "float 5s ease-in-out infinite",
        "scan":       "scan 3s linear infinite",
        "pulse-ring": "pulseRing 2s ease-out infinite",
        "glow":       "glow 2s ease-in-out infinite",
      },
      keyframes: {
        fadeUp:    { from:{ opacity:"0", transform:"translateY(30px)" }, to:{ opacity:"1", transform:"translateY(0)" } },
        fadeIn:    { from:{ opacity:"0" }, to:{ opacity:"1" } },
        float:     { "0%,100%":{ transform:"translateY(0)" }, "50%":{ transform:"translateY(-12px)" } },
        scan:      { "0%":{ transform:"translateY(-100%)" }, "100%":{ transform:"translateY(400%)" } },
        pulseRing: { "0%":{ transform:"scale(0.8)", opacity:"1" }, "100%":{ transform:"scale(2)", opacity:"0" } },
        glow:      { "0%,100%":{ boxShadow:"0 0 20px rgba(58,82,245,0.3)" }, "50%":{ boxShadow:"0 0 40px rgba(58,82,245,0.7)" } },
      },
      boxShadow: {
        "navy-glow": "0 0 30px rgba(58,82,245,0.25)",
        "gold-glow": "0 0 30px rgba(245,158,11,0.25)",
        "card":      "0 4px 24px rgba(8,12,40,0.3)",
        "card-hover":"0 12px 40px rgba(8,12,40,0.5)",
      },
    },
  },
  plugins: [],
};
