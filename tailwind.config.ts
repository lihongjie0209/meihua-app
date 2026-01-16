import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: [
          "'Noto Serif SC'",
          "'Georgia'",
          "serif",
        ],
        ancient: [
          "'Noto Serif SC'",
          "serif",
        ],
      },
      fontWeight: {
        normal: "600",
        medium: "700",
        semibold: "700",
        bold: "800",
      },
    },
  },
  darkMode: "class",
  plugins: [],
} satisfies Config;
