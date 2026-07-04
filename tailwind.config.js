/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        // 深空墨蓝基底
        ink: {
          950: "#070D1F",
          900: "#0E1B33",
          800: "#15244A",
          700: "#1E3160",
          600: "#2A4180",
        },
        // 微信标志绿
        wechat: {
          DEFAULT: "#07C160",
          50: "#E6FBF0",
          100: "#C7F5DD",
          400: "#3DD988",
          500: "#07C160",
          600: "#06A552",
          700: "#058544",
        },
        // 暖橙强调
        ember: {
          DEFAULT: "#FF8C42",
          400: "#FFA666",
          500: "#FF8C42",
          600: "#E6752E",
        },
        mist: {
          50: "#F5F7FA",
          100: "#EEF2F8",
          200: "#DDE5F0",
        },
        coal: {
          800: "#1A1A2E",
          900: "#111122",
        },
      },
      fontFamily: {
        display: ['"Sora"', "system-ui", "sans-serif"],
        sans: ['"Noto Sans SC"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
      boxShadow: {
        glow: "0 0 40px -8px rgba(7, 193, 96, 0.55)",
        "glow-sm": "0 0 20px -6px rgba(7, 193, 96, 0.45)",
        card: "0 18px 40px -20px rgba(0, 0, 0, 0.6)",
        "card-hover": "0 26px 60px -22px rgba(7, 193, 96, 0.35)",
      },
      borderRadius: {
        pill: "999px",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "radial-glow":
          "radial-gradient(circle at 30% 20%, rgba(7,193,96,0.18), transparent 45%), radial-gradient(circle at 80% 70%, rgba(255,140,66,0.14), transparent 50%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-8px)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.8)", opacity: "0.7" },
          "100%": { transform: "scale(2)", opacity: "0" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        float: "float 4s ease-in-out infinite",
        "pulse-ring": "pulse-ring 1.8s ease-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
