"use client";
// Hero trang chủ: ảnh lớn dịch nhẹ theo con trỏ chuột khi chuột ở trong section (yêu cầu chủ dự án 21/12/2026).
// Chỉ đặt biến CSS --hx, --hy ∈ [-1, 1] lên section; chuyển động do class .hero-parallax (globals.css) đảm nhận.
// Không chạy với màn hình cảm ứng hoặc khi bật prefers-reduced-motion.
import { useEffect, useRef, type ReactNode } from "react";

export function HeroParallax({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = section.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width) * 2 - 1;
        const y = ((e.clientY - r.top) / r.height) * 2 - 1;
        el.style.setProperty("--hx", Math.max(-1, Math.min(1, x)).toFixed(3));
        el.style.setProperty("--hy", Math.max(-1, Math.min(1, y)).toFixed(3));
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.setProperty("--hx", "0");
      el.style.setProperty("--hy", "0");
    };
    section.addEventListener("pointermove", onMove, { passive: true });
    section.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      <div className="hero-parallax absolute inset-0">{children}</div>
    </div>
  );
}
