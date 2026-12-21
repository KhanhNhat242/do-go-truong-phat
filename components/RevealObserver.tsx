"use client";

import { useEffect } from "react";

/**
 * Bật hiệu ứng [data-reveal] (globals.css) khi phần tử cuộn vào màn hình.
 * Theo dõi cả phần tử thêm sau khi chuyển trang (MutationObserver).
 *
 * Tránh lệch hydration: observer này chạy ngay khi layout hydrate, trong khi các vùng Suspense
 * stream sau có thể CHƯA hydrate. Gắn class `is-revealed` vào phần tử chưa hydrate làm className
 * trong DOM khác HTML server → React báo "attributes didn't match". Vì vậy chỉ gắn class khi
 * phần tử đã được React hydrate (có fiber), chưa thì thử lại ở khung hình sau (tối đa ~4s rồi hiện luôn
 * để nội dung không bao giờ bị ẩn).
 *
 * Giữ trạng thái: khi React render lại và ghi đè className (vd className phụ thuộc state),
 * class `is-revealed` bị xoá → phần tử ẩn lại. Theo dõi thuộc tính class để gắn lại ngay.
 */
const CLS = "is-revealed";
const MAX_WAIT_MS = 4000;

const isHydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));

export function RevealObserver() {
  useEffect(() => {
    const revealed = new WeakSet<Element>();
    let alive = true;

    const reveal = (el: Element, since = performance.now()) => {
      if (!alive || !el.isConnected) return;
      if (isHydrated(el) || performance.now() - since > MAX_WAIT_MS) {
        revealed.add(el);
        el.classList.add(CLS);
      } else {
        requestAnimationFrame(() => reveal(el, since));
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            io.unobserve(e.target);
            reveal(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const watch = (el: Element) => {
      if (!revealed.has(el) && !el.classList.contains(CLS)) io.observe(el);
    };
    const scan = (root: ParentNode) => root.querySelectorAll("[data-reveal]").forEach(watch);
    scan(document);

    const mo = new MutationObserver((muts) => {
      for (const m of muts) {
        if (m.type === "attributes") {
          // React ghi đè className → gắn lại class đã hiện (trước khi trình duyệt vẽ, không nháy)
          const el = m.target as Element;
          if (revealed.has(el) && !el.classList.contains(CLS)) el.classList.add(CLS);
          continue;
        }
        m.addedNodes.forEach((n) => {
          if (n instanceof Element) {
            if (n.matches("[data-reveal]")) watch(n);
            scan(n);
          }
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

    return () => {
      alive = false;
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
