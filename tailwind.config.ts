import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        valentine: {
          pink: "#FFB6C1",
          rose: "#FF69B4",
          red: "#DC143C",
          lavender: "#E6E6FA",
          deepPink: "#FF1493",
        },
      },
      fontFamily: {
        pacifico: ["Pacifico", "cursive"],
        dancing: ["Dancing Script", "cursive"],
        poppins: ["Poppins", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
