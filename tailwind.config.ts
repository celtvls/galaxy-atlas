import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        void: "#030712",
        ink: "#08111f",
        aurora: "#7c3aed",
        plasma: "#22d3ee",
        comet: "#e0e7ff"
      },
      boxShadow: {
        glow: "0 0 30px rgba(34, 211, 238, 0.22)",
        violet: "0 0 36px rgba(124, 58, 237, 0.24)"
      },
      backgroundImage: {
        "radial-grid":
          "linear-gradient(120deg, rgba(124, 58, 237, 0.18), transparent 36%), linear-gradient(240deg, rgba(34, 211, 238, 0.14), transparent 34%), linear-gradient(180deg, #030712 0%, #07101f 48%, #030712 100%)"
      }
    }
  },
  plugins: []
};

export default config;
