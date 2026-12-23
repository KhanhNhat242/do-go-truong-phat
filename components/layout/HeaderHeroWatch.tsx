"use client";
// Header hoà vào Hero trang chủ (yêu cầu chủ dự án 23/12/2026).
// CSS (globals.css, `.site-header`) tự cho header kiểu "trong Hero" khi trang có [data-header-blend] → không chớp lúc tải.
// Component này gắn 2 cờ lên header:
// - data-scrolled: đã cuộn khỏi đầu trang (desktop: header hết trong suốt, thành nâu đặc).
// - data-past-hero: đáy Hero đã cuộn qua đáy header → header về nền trắng, menu về giữa, hiện lại nút hotline.
// Khi đổi data-past-hero, menu trượt mượt từ vị trí cũ sang vị trí mới (FLIP), nút hotline hiện dần.
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

export function HeaderHeroWatch() {
  const pathname = usePathname();

  useEffect(() => {
    const header = document.querySelector<HTMLElement>(".site-header");
    const hero = document.querySelector<HTMLElement>("[data-header-blend]");
    if (!header) return;
    if (!hero) {
      header.removeAttribute("data-past-hero");
      header.removeAttribute("data-scrolled");
      return;
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const nav = header.querySelector<HTMLElement>("nav");
    const call = header.querySelector<HTMLElement>("a[href^='tel:']");
    let frame = 0;
    let first = true;

    const update = () => {
      frame = 0;
      header.toggleAttribute("data-scrolled", window.scrollY > 4);
      const past = hero.getBoundingClientRect().bottom <= header.offsetHeight + 1;
      if (past === header.hasAttribute("data-past-hero")) return;

      const before = nav?.getBoundingClientRect().left ?? 0;
      header.toggleAttribute("data-past-hero", past);
      if (first || reduce.matches || !nav || nav.offsetParent === null) return;

      const dx = before - nav.getBoundingClientRect().left;
      if (dx) {
        nav.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 500, easing: EASE });
      }
      if (past && call && call.offsetParent !== null) {
        call.animate(
          [
            { opacity: 0, transform: "translateX(12px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 400, easing: EASE },
        );
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    first = false;
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  return null;
}
