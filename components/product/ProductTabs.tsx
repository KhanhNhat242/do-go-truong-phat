"use client";
// FR-05 — Tab thông tin sản phẩm: danh sách tab dọc bên trái (desktop), ngang cuộn được (mobile).
// Bàn phím: mũi tên lên/xuống/trái/phải đổi tab (WAI-ARIA Tabs).
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { label: string; content: ReactNode };

export function ProductTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  return (
    <div className="lg:grid lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-14 xl:gap-20">
      <div
        role="tablist"
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="no-scrollbar -mx-4 flex gap-6 overflow-x-auto border-b border-line px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:flex-col lg:gap-1 lg:self-start lg:border-0 lg:px-0"
      >
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={on}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`relative min-h-11 shrink-0 whitespace-nowrap text-left text-base font-semibold transition-colors ${
                on ? "text-wood-900" : "text-muted hover:text-wood-900"
              }`}
            >
              <span className="relative inline-block pb-2.5 lg:py-2">
                {t.label}
                <span
                  aria-hidden
                  className={`absolute bottom-0 left-0 h-0.5 bg-wood-900 transition-all duration-300 lg:bottom-1 ${on ? "w-full" : "w-0"}`}
                />
              </span>
            </button>
          );
        })}
      </div>

      {tabs.map((t, i) => (
        <div
          key={t.label}
          role="tabpanel"
          id={`${id}-panel-${i}`}
          aria-labelledby={`${id}-tab-${i}`}
          hidden={i !== active}
          tabIndex={0}
          className="pt-6 focus-visible:outline-none lg:pt-0"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
