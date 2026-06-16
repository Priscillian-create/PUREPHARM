import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        purela: {
          orange: "#f97316",
          green: "#16a34a",
          ink: "#12231d",
          mint: "#e9f8ef",
          cloud: "#f7faf8"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(18, 35, 29, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
