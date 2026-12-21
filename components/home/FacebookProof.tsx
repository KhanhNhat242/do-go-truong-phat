// Trang chủ – Section 7: Uy tín Facebook. Số liệu đúng nguyên văn phiếu; KHÔNG bịa lời đánh giá (RULES R2.1)
import { site, stats } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { FacebookIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

// Đúng nguyên văn REQUIREMENTS mục 7: "19K người theo dõi", "92% đề xuất (28 đánh giá)"
const facts = [
  { value: stats.followers, label: "người theo dõi Page" },
  { value: stats.recommendPercent, label: `đề xuất (${stats.reviewCount} đánh giá)` },
];

export function FacebookProof() {
  return (
    <section aria-labelledby="fb-title" className="bg-cream-200 py-12 lg:py-18">
      <Container className="grid items-center gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div data-reveal="left">
          <h2 id="fb-title" className="text-[28px] font-bold leading-[1.18] tracking-[-0.015em] text-wood-900 sm:text-[34px] lg:text-[40px]">
            {noOrphan("Được khách tin chọn trên Facebook")}
          </h2>
          <p className="mt-3 text-base text-muted sm:text-[17px]">
            {noOrphan("Xem ảnh mẫu mới, hỏi giá và đọc đánh giá của khách đã mua ngay trên Page của cửa hàng.")}
          </p>
          <ButtonLink href={site.facebook} className="mt-6">
            <FacebookIcon className="size-5" /> Xem Page Facebook
          </ButtonLink>
        </div>

        <ul data-reveal="up" className="grid grid-cols-2 border-y border-wood-300/70">
          {facts.map(({ value, label }, i) => (
            <li key={label} className={`py-6 sm:py-8 ${i ? "border-l border-wood-300/70 pl-5 sm:pl-10" : "pr-5 sm:pr-10"}`}>
                <span className="block text-[44px] font-extrabold leading-none tracking-tight text-wood-900 sm:text-[64px] lg:text-[72px]">{value}</span>
                <span className="mt-2 block text-base text-wood-900 sm:text-lg">{noOrphan(label)}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
