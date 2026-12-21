"use client";
// FR-02 — Hai tấm vé KM Tết "nổi bồng bềnh" (yêu cầu chủ dự án 21/12/2026, ngoại lệ với REQUIREMENTS 9.5).
// - Mỗi vé nhấp nhô + nghiêng nhẹ như trên mặt nước, 2 vé lệch nhịp (CSS .ticket-float).
// - Rê chuột / focus bàn phím vào vé: vé dời vào giữa màn hình (ngang và dọc, trừ header) và phóng to nhẹ;
//   vé còn lại lùi xuống. Sự kiện gắn vào ô <li> đứng yên; vé đã dời vẫn là con của <li> nên rê theo vẫn giữ.
// - prefers-reduced-motion: không nổi, không dời (globals.css).
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/** Header cao 64px (mobile) / 76px (lg) — giữ khớp với components/layout/Header.tsx */
const headerHeight = () => (window.innerWidth >= 1024 ? 76 : 64);

export function FloatingTickets({ tickets }: { tickets: ReactNode[] }) {
  const focused = useRef<HTMLLIElement | null>(null);

  /** Tính độ dời để tâm vé trùng tâm vùng nhìn thấy (dưới header) */
  const center = (li: HTMLLIElement) => {
    const r = li.getBoundingClientRect();
    const top = headerHeight();
    const cx = window.innerWidth / 2;
    const cy = top + (window.innerHeight - top) / 2;
    li.style.setProperty("--tx", `${Math.round(cx - (r.left + r.width / 2))}px`);
    li.style.setProperty("--ty", `${Math.round(cy - (r.top + r.height / 2))}px`);
  };

  const open = (li: HTMLLIElement) => {
    if (focused.current && focused.current !== li) focused.current.classList.remove("is-focus");
    center(li);
    li.classList.add("is-focus");
    focused.current = li;
  };

  const close = (li: HTMLLIElement) => {
    li.classList.remove("is-focus");
    if (focused.current === li) focused.current = null;
  };

  // Đang phóng mà trang cuộn / đổi cỡ → tính lại để vé vẫn nằm giữa màn hình
  useEffect(() => {
    let frame = 0;
    const onChange = () => {
      if (frame || !focused.current) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        if (focused.current) center(focused.current);
      });
    };
    window.addEventListener("scroll", onChange, { passive: true });
    window.addEventListener("resize", onChange);
    return () => {
      window.removeEventListener("scroll", onChange);
      window.removeEventListener("resize", onChange);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ul className="ticket-list mx-auto grid max-w-[1280px] gap-8 md:gap-10 lg:grid-cols-2 lg:gap-10">
      {tickets.map((ticket, i) => (
        <li
          key={i}
          data-reveal="up"
          style={{ "--reveal-delay": `${i * 140}ms` } as CSSProperties}
          className={`ticket-slot relative grid ${i % 2 === 0 ? "lg:mb-16" : "lg:mt-16"}`}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") open(e.currentTarget);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") close(e.currentTarget);
          }}
          onFocus={(e) => {
            if ((e.target as HTMLElement).matches(":focus-visible")) open(e.currentTarget);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close(e.currentTarget);
          }}
        >
          <div className="ticket-float grid">
            <div className="ticket-focus grid">{ticket}</div>
          </div>
        </li>
      ))}
    </ul>
  );
}
