import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: "#f1f5ff",
          100: "#e5ecff",
          200: "#ccdaff",
          300: "#b2c7ff",
          400: "#7f9fff",
          500: "#4d77ff",
          600: "#345de6",
          700: "#2847b4",
          800: "#1d3183",
          900: "#111c51"
        }
      },
      boxShadow: {
        glow: "0 0 60px rgba(77, 119, 255, 0.25)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
