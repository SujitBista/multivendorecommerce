import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dbe7ff",
          200: "#b8d0ff",
          300: "#8aafff",
          400: "#5c8dff",
          500: "#2e6bff",
          600: "#2254cc",
          700: "#193f99",
          800: "#102a66",
          900: "#091a40"
        },
        success: "#16a34a",
        warning: "#f59e0b",
        danger: "#dc2626",
        muted: "#64748b"
      },
      boxShadow: {
        card: "0 10px 30px rgba(15, 23, 42, 0.08)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui"]
      }
    }
  },
  plugins: []
};

export default config;
