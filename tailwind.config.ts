import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ocean: {
          950: "#041f31",
          900: "#05283f",
          800: "#073b5a",
          600: "#0b74a5",
          500: "#0ea5e9",
          300: "#67e8f9",
          100: "#e0f7ff"
        }
      },
      boxShadow: {
        ocean: "0 20px 60px rgba(5,40,63,.28)"
      }
    }
  },
  plugins: []
};
export default config;
