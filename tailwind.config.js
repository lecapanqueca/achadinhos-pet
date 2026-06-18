/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1BA97A",
          "primary-dark": "#0E7A58",
          "primary-light": "#E8F8F2",
          accent: "#F97316",
          "accent-dark": "#C75A0A",
          "accent-light": "#FFF3E8",
        },
        ink: {
          primary: "#1A2621",
          secondary: "#4A6359",
          tertiary: "#8DA89E",
        },
        page: "#F4FAF7",
        border: "#D4E8DF",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "sans-serif"],
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "22px",
      },
      boxShadow: {
        card: "0 2px 16px rgba(27, 169, 122, 0.10)",
        btn: "0 4px 14px rgba(249, 115, 22, 0.30)",
        "btn-hover": "0 6px 18px rgba(249, 115, 22, 0.38)",
      },
    },
  },
  plugins: [],
};
