/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // 微信绿主色调
        primary: {
          DEFAULT: "#1AAD19",
          50: "#E8F5E8",
          100: "#D1EBD1",
          200: "#A3D7A3",
          300: "#75C375",
          400: "#47AF47",
          500: "#1AAD19",
          600: "#158A14",
          700: "#10680F",
          800: "#0B450A",
          900: "#062305",
        },
        // 背景色
        background: {
          DEFAULT: "#FFFFFF",
          secondary: "#F5F5F5",
          muted: "#FAFAFA",
        },
        // 文本颜色
        foreground: {
          DEFAULT: "#1F2937",
          muted: "#6B7280",
          light: "#9CA3AF",
        },
        // 边框颜色
        border: {
          DEFAULT: "#E5E7EB",
          muted: "#F3F4F6",
        },
      },
      fontSize: {
        // 根据产品需求调整字体大小
        "title-lg": ["22px", { lineHeight: "1.4", fontWeight: "600" }],
        "title-md": ["20px", { lineHeight: "1.4", fontWeight: "600" }],
        "title-sm": ["18px", { lineHeight: "1.4", fontWeight: "600" }],
        "body-lg": ["16px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "1.6", fontWeight: "400" }],
        "body-sm": ["12px", { lineHeight: "1.5", fontWeight: "400" }],
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Noto Sans",
          "Helvetica",
          "Arial",
          "sans-serif",
          "Apple Color Emoji",
          "Segoe UI Emoji",
        ],
        mono: ["Monaco", "Consolas", "Liberation Mono", "Courier New", "monospace"],
      },
      borderRadius: {
        lg: "8px",
        md: "6px",
        sm: "4px",
      },
      boxShadow: {
        sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        DEFAULT: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
        lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
      },
    },
  },
  plugins: [],
};
