/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#123c2b",
        "forest-deep": "#0b291d",
        leaf: "#477a4f",
        lime: "#c5e28b",
        cream: "#f7f6ef",
        ink: "#1a2c20",
        clay: "#9c452c"
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
        label: ["Manrope", "sans-serif"]
      },
      boxShadow: {
        card: "0 22px 60px rgba(11, 41, 29, .12)",
        glow: "0 0 80px rgba(197, 226, 139, .18)"
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "stamp-turn": "stamp-turn 24s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        "stamp-turn": {
          to: { transform: "rotate(360deg)" }
        }
      }
    }
  },
  plugins: []
};
