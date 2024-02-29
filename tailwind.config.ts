import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        lato: ["Lato", "sans-serif"],
        parabola: ["Parabola", "sans-serif"],
        roboto: ["Roboto", "sans-serif"],
        alice: ["Alice", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
