/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefcf7",
          100: "#d7f7ea",
          500: "#1a8f6f",
          600: "#16785e",
          700: "#135f4c"
        },
        "secondary-fixed": "#e4e2e1",
        "tertiary-fixed": "#f4e0bf",
        "on-tertiary-fixed": "#241a06",
        "surface-container-low": "#f6f3f2",
        "surface": "#fcf9f8",
        "background": "#fcf9f8",
        "error-container": "#ffdad6",
        "surface-container-high": "#eae7e7",
        "inverse-primary": "#e9c176",
        "on-secondary-fixed": "#1b1c1c",
        "surface-variant": "#e5e2e1",
        "error": "#ba1a1a",
        "tertiary-container": "#b5a385",
        "surface-container-highest": "#e5e2e1",
        "surface-container": "#f0eded",
        "inverse-surface": "#313030",
        "outline": "#7f7667",
        "primary-fixed": "#ffdea5",
        "on-error-container": "#93000a",
        "secondary": "#5f5e5e",
        "on-secondary": "#ffffff",
        "secondary-fixed-dim": "#c8c6c5",
        "on-tertiary-container": "#463922",
        "on-background": "#1c1b1b",
        "surface-dim": "#dcd9d9",
        "on-primary-fixed": "#261900",
        "on-secondary-fixed-variant": "#474747",
        "tertiary": "#6b5c43",
        "surface-bright": "#fcf9f8",
        "tertiary-fixed-dim": "#d7c4a5",
        "primary-container": "#c5a059",
        "primary-fixed-dim": "#e9c176",
        "on-primary-fixed-variant": "#5d4201",
        "on-secondary-container": "#656464",
        "primary": "#775a19",
        "on-error": "#ffffff",
        "outline-variant": "#d1c5b4",
        "on-tertiary-fixed-variant": "#52452d",
        "surface-tint": "#775a19",
        "secondary-container": "#e4e2e1",
        "on-primary-container": "#4e3700",
        "on-surface": "#1c1b1b",
        "on-tertiary": "#ffffff",
        "inverse-on-surface": "#f3f0ef",
        "surface-container-lowest": "#ffffff",
        "on-surface-variant": "#4e4639",
        "on-primary": "#ffffff"
      },
      fontFamily: {
        "headline": ["Noto Serif", "serif"],
        "body": ["Manrope", "sans-serif"],
        "label": ["Manrope", "sans-serif"],
        "manrope": ["Manrope", "sans-serif"]
      }
    }
  },
  plugins: []
};
