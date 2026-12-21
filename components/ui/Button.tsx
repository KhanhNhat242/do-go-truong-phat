import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "light" | "ghost-light" | "promo";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-wood-900 text-white hover:bg-wood-700",
  outline:
    "border border-wood-500 bg-white text-wood-900 hover:border-wood-700 hover:bg-cream-100",
  light: "bg-white text-wood-900 hover:bg-cream-100",
  "ghost-light": "border border-white/40 text-white hover:bg-white/10",
  // Chỉ dùng trong khối khuyến mãi (RULES R5.2)
  // Nền vàng → chữ nâu đậm (tương phản ~8:1)
  promo: "bg-promo-yellow text-wood-900 hover:bg-white",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[15px]",
  lg: "min-h-13 px-6 text-base sm:px-7",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra = "") {
  return `inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold press ${variants[variant]} ${sizes[size]} ${extra}`;
}

type Props = {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function ButtonLink({ href, variant, size, className = "", children, external, ...rest }: Props) {
  const cls = buttonClass(variant, size, className);
  if (external || href.startsWith("tel:") || href.startsWith("http")) {
    return (
      <a
        href={href}
        className={cls}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
