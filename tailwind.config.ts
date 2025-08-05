import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      corePlugins: {
        aspectRatio: false,
      },
      plugins: [require("@tailwindcss/aspect-ratio")],
      colors: {
        accent: "#FF5B01",
        gray: "#808080",
        slate: "#787F84",
        shaft: "#252525",
        silver: "#C9C9C9",
        mercury: "#E7E7E7",
        haze: "#F8F9F9",
        cod: "#191919",
      },
      spacing: {
        "4.5": "1.125rem",
        18: "4.5rem",
        20: "5rem",
        23: "5.75rem",
        30: "7.5rem",
        31: "7.75rem",
        38: "9.5rem",
        90: "22.5rem",
        102: "25.5rem",
        108: "27rem",
        165: "41.25rem",
        222: "55.5rem",
      },
      opacity: { 12: "12%" },
      fontSize: {
        sm: ["14px", "16px"],
        xl: ["20px", "24px"],
        "7xl": ["72px", "86px"],
      },
      zIndex: {
        1: "1",
      },
      keyframes: {
        arrow: {
          "40%": { transform: "translate(-10px, 10px)" },
          "70%": { transform: "translate(10px, -10px)" },
          "100%": { transform: "translate(0, 0)" },
        },
      },
      animation: {
        arrow: "arrow 0.8s ease 0.2s",
      },
      transitionTimingFunction: {
        custom: "cubic-bezier(.13,-0.34,0,1.31)",
      },
    },
  },
  plugins: [],
};

export default config;
