// Banner đầu trang /san-pham (REQUIREMENTS mục 5, 10). Bố cục theo ảnh mẫu chủ dự án gửi 23/12/2026:
// ảnh thật tràn hết banner, phủ lớp nâu đậm; cụm chữ trắng căn giữa: breadcrumb chữ hoa nhỏ (thay dòng nhỏ phía trên
// của mẫu), H1 chữ hoa lớn, mô tả. Bỏ nút của mẫu theo yêu cầu chủ dự án 23/12/2026.
// Chiều cao bằng banner trang /dong-do-theo-yeu-cau: 462px mobile, 370px tablet, 432px desktop.
import Image from "next/image";
import Link from "next/link";
import type { ImageAsset } from "@/data/types";
import { Container } from "@/components/ui/Container";
import { noOrphan } from "@/lib/text";

type Crumb = { href?: string; label: string };

type Props = {
  title: string;
  description: string;
  image: ImageAsset;
  crumbs: Crumb[];
  imagePosition?: string;
};

export function CatalogHero({ title, description, image, crumbs, imagePosition = "center" }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-wood-900 text-white">
      <Image
        src={image.src}
        alt={image.alt}
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: imagePosition }}
      />
      {/* Lớp nâu đậm phủ đều + tối hơn ở giữa để chữ trắng đủ tương phản (WCAG AA) */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-wood-900/60" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(43_33_24/0.55),transparent_70%)]" />

      <Container className="flex min-h-[462px] flex-col items-center justify-center py-10 text-center sm:min-h-[370px] lg:min-h-[432px]">
        <nav aria-label="Đường dẫn" className="animate-hero-in">
          <ol className="flex flex-wrap items-center justify-center gap-x-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-white/85">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 transition hover:text-white hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="inline-flex min-h-11 items-center text-white">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden>/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1
          className="animate-hero-in mt-1 text-[38px] font-extrabold uppercase leading-[1.05] tracking-[-0.01em] sm:text-[52px] lg:text-[clamp(52px,4.6vw,72px)]"
          style={{ animationDelay: "80ms" }}
        >
          {noOrphan(title)}
        </h1>
        <p
          className="animate-hero-in mt-4 max-w-[36rem] text-base text-white/90 sm:text-lg"
          style={{ animationDelay: "160ms" }}
        >
          {noOrphan(description)}
        </p>
      </Container>
    </section>
  );
}
