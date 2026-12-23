import Image from "next/image";
import Link from "next/link";
import { logo, site } from "@/data/site";

export function Logo({ tone = "dark", size = 48, preload = false }: { tone?: "dark" | "light"; size?: number; preload?: boolean }) {
  const light = tone === "light";
  return (
    <Link href="/" className="group flex shrink-0 items-center gap-3" aria-label={`${site.name} – Trang chủ`}>
      <Image
        src={logo.src}
        width={size}
        height={size}
        alt=""
        className="rounded-full transition-transform duration-500 group-hover:rotate-[8deg]"
        preload={preload}
      />
      <span className="flex flex-col leading-tight">
        <span className={`whitespace-nowrap text-[17px] font-extrabold tracking-[-0.01em] sm:text-lg ${light ? "text-white" : "text-wood-900 transition-colors duration-500 over-hero:text-white"}`}>
          {site.name}
        </span>
        <span className={`whitespace-nowrap text-[12px] font-medium ${light ? "text-white/70" : "text-muted transition-colors duration-500 over-hero:text-white/80"}`}>
          Long Xuyên · Châu Đốc
        </span>
      </span>
    </Link>
  );
}
