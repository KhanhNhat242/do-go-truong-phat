"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { CloseIcon, FacebookIcon, MenuIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="press inline-flex size-11 items-center justify-center rounded-full border border-line bg-white text-wood-900 over-hero:border-transparent"
        aria-label="Mở menu"
        aria-expanded={open}
      >
        <MenuIcon className="size-5" />
      </button>

      <div
        className={`fixed inset-0 z-50 transition ${open ? "visible" : "invisible"}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-wood-900/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <span className="font-bold text-wood-900">{site.name}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="press inline-flex size-11 items-center justify-center rounded-full text-wood-900 hover:bg-cream-100"
              aria-label="Đóng menu"
            >
              <CloseIcon className="size-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Menu di động">
            <ul className="space-y-1">
              {[{ href: "/", label: "Trang chủ" }, ...nav].map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`press flex min-h-12 items-center rounded-xl px-4 text-[17px] font-semibold ${
                        active ? "bg-cream-200 text-wood-900" : "text-foreground hover:bg-cream-100"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="space-y-2.5 border-t border-line p-5">
            <a href={site.phone.tel} className="press flex min-h-12 items-center justify-center gap-2 rounded-full bg-wood-900 font-semibold text-white">
              <PhoneIcon className="size-5" /> Gọi {site.phone.display}
            </a>
            <div className="grid grid-cols-2 gap-2.5">
              <a href={site.zalo} target="_blank" rel="noopener noreferrer" className="press flex min-h-12 items-center justify-center gap-2 rounded-full border border-line font-semibold text-wood-900">
                <ZaloIcon className="size-5" /> Zalo
              </a>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="press flex min-h-12 items-center justify-center gap-2 rounded-full border border-line font-semibold text-wood-900">
                <FacebookIcon className="size-5" /> Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
