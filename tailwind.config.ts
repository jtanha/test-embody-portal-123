import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        md: "744px",
        xl: "1440px",
      },
      spacing: {
        radius: "0.5rem",
        "4.5": "1.125rem",
        "13": "3.25rem",
        "18": "4.5rem",
        "19": "4.75rem",
        "23": "5.75rem",
        "50": "12.5rem",
      },
      colors: {
        fog: "#f2f8fd",
        midnight: "#232323",
        abyss: "#21527c",
        coral: "#e58c93",
        sea: "#3b86a4",
        sky: "#9acbec",
        ring: "hsl(215 20.2% 65.1%)",
        destructive: "hsl(0 100% 50%)",
        accent: "hsl(210 40% 96.1%)",
        secondary: "hsl(210 40% 96.1%)",
        primary: "hsl(222.2 47.4% 11.2%)",
        input: "hsl(214.3 31.8% 91.4%)",
        border: "hsl(214.3 31.8% 91.4%)",
        popover: "hsl(0 0% 100%)",
        card: "hsl(0 0% 100%)",
        muted: "hsl(210 40% 96.1%)",
        background: "hsl(0 0% 100%)",
        foreground: "hsl(222.2 47.4% 11.2%)",
        "destructive-foreground": "hsl(210 40% 98%)",
        "accent-foreground": "hsl(222.2 47.4% 11.2%)",
        "secondary-foreground": "hsl(222.2 47.4% 11.2%)",
        "primary-foreground": "hsl(210 40% 98%)",
        "popover-foreground": "hsl(222.2 47.4% 11.2%)",
        "card-foreground": "hsl(222.2 47.4% 11.2%)",
        "muted-foreground": "hsl(215.4 16.3% 46.9%)",
      },
      dropShadow: {
        mild: "0px 4px 4px rgba(0,0,0,0.25)",
      },
      fontFamily: {
        inter: ["var(--font-inter)"],
        poppins: ["var(--font-poppins)"],
        alexandria: ["var(--font-alexandria)"],
        sans: ["var(--font-inter)", ...defaultTheme.fontFamily.sans],
        mono: ["var(--font-roboto-mono)", ...defaultTheme.fontFamily.mono],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      animation: {
        fadeIn: "fadeIn 1s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
