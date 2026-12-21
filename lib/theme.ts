// Bản sao token màu cho antd ConfigProvider (antd cần giá trị thật, không đọc được CSS var lúc SSR).
// PHẢI khớp với @theme trong app/globals.css (RULES R5.1).
export const colors = {
  foreground: "#2b2118",
  muted: "#6b5a4c",
  wood900: "#4a2e1c",
  wood700: "#7a4b2a",
  wood500: "#a9714a", // viền ô nhập: 4.08:1 trên nền trắng (≥ 3:1 cho thành phần giao diện, WCAG 1.4.11)
  wood300: "#d9b998",
  cream100: "#faf5ee",
  line: "#efe8dc",
  promoRed: "#c8102e",
  /** quầng focus quanh ô nhập (wood-300, 55%) */
  focusRing: "rgb(217 185 152 / 0.55)",
} as const;
