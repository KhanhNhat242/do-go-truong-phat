"use client";

import { ConfigProvider } from "antd";
import viVN from "antd/locale/vi_VN";
import type { ReactNode } from "react";
import { colors } from "@/lib/theme";

/** Theme antd dùng chung token màu với Tailwind (RULES R7.4) */
export function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      locale={viVN}
      theme={{
        token: {
          colorPrimary: colors.wood700,
          colorText: colors.foreground,
          colorTextSecondary: colors.muted,
          // Viền ô nhập ≥ 3:1 (Accessible & Ethical) — wood-500 trên nền trắng 4.08:1
          colorBorder: colors.wood500,
          colorBorderSecondary: colors.line,
          colorError: colors.promoRed,
          borderRadius: 12,
          controlHeight: 48,
          fontSize: 16,
          fontFamily: "var(--font-be-vietnam), ui-sans-serif, system-ui, sans-serif",
        },
        components: {
          Form: { labelFontSize: 16, itemMarginBottom: 20 },
          Input: {
            hoverBorderColor: colors.wood700,
            activeBorderColor: colors.wood900,
            activeShadow: `0 0 0 4px ${colors.focusRing}`,
          },
          Select: {
            hoverBorderColor: colors.wood700,
            activeBorderColor: colors.wood900,
            activeOutlineColor: colors.focusRing,
            optionSelectedBg: colors.cream100,
          },
          Checkbox: { controlInteractiveSize: 20 },
          Button: { fontWeight: 600, primaryShadow: "none" },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
