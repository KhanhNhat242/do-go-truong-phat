import type { CSSProperties, ReactNode } from "react";
import { noOrphan } from "@/lib/text";

type Props = {
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: ReactNode;
  as?: "h1" | "h2";
  id?: string;
};

/**
 * Tiêu đề section. Khoảng cách tới nội dung: 24–28px mobile, 40px desktop
 * (do wrapper mb-7 / lg:mb-10 đảm nhận).
 * Không dùng "eyebrow" nhỏ phía trên tiêu đề: chỉ nhắc lại tiêu đề, không thêm thông tin.
 */
export function SectionHeading({
  title,
  description,
  align = "left",
  tone = "dark",
  action,
  as: Tag = "h2",
  id,
}: Props) {
  const center = align === "center";
  const light = tone === "light";
  return (
    <div
      className={`mb-7 flex flex-col gap-4 lg:mb-10 ${
        center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className="max-w-2xl" data-reveal="up">
        <Tag
          id={id}
          className={`text-[28px] font-bold leading-[1.18] tracking-[-0.015em] sm:text-[34px] lg:text-[40px] ${
            light ? "text-white" : "text-wood-900"
          }`}
        >
          {noOrphan(title)}
        </Tag>
        {description && (
          <p className={`mt-3 text-base sm:text-[17px] ${light ? "text-white/85" : "text-muted"}`}>
            {noOrphan(description)}
          </p>
        )}
      </div>
      {action && (
        <div className="shrink-0" data-reveal="up" style={{ "--reveal-delay": "120ms" } as CSSProperties}>
          {action}
        </div>
      )}
    </div>
  );
}
