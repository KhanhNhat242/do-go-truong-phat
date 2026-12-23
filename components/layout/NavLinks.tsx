"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, tetPromo } from "@/data/site";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Menu chính" className="hidden lg:block">
      <ul className="flex items-center gap-0.5 xl:gap-2">
        {nav.map((item) => {
          const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const promo = tetPromo.enabled && item.href === "/khuyen-mai";
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`press relative inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-[15px] font-semibold xl:px-4 ${
                  active ? "bg-cream-200 text-wood-900" : "text-foreground/80 hover:bg-cream-100 hover:text-wood-900 over-hero:text-white over-hero:hover:bg-white/15 over-hero:hover:text-white"
                }`}
              >
                {promo && <span className="size-2 rounded-full bg-promo-red over-hero:bg-promo-yellow" aria-hidden />}
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
