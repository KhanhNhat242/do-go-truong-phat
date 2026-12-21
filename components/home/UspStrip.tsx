// Trang chủ – Section 2: Dải USP & cam kết (REQUIREMENTS mục 7 – đúng nguyên văn)
// Dải chữ phẳng, chia bằng đường kẻ — không dùng thẻ icon/tiêu đề/mô tả giống hệt nhau.
import { stats } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { BoxIcon, CardIcon, ShieldIcon, StoreIcon, ThumbIcon, TruckIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

const items = [
  { icon: StoreIcon, title: `${stats.storeCount} cửa hàng`, sub: "Long Xuyên & Châu Đốc" },
  { icon: BoxIcon, title: "Hàng có sẵn", sub: "Nhận đặt theo yêu cầu" },
  { icon: TruckIcon, title: "Miễn phí giao & lắp", sub: "Tận nhà khách hàng" },
  { icon: CardIcon, title: "Trả góp 0%", sub: "Mua trước, trả dần" },
  { icon: ShieldIcon, title: stats.warranty, sub: "Tuỳ từng sản phẩm" },
  { icon: ThumbIcon, title: `${stats.followers} người theo dõi`, sub: `${stats.recommendPercent} đề xuất (${stats.reviewCount} đánh giá)` },
];

export function UspStrip() {
  return (
    <section aria-label="Cam kết của Trường Phát" className="border-y border-line bg-cream-200 py-8 lg:py-10">
      <Container>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-6 md:grid-cols-3 md:gap-x-8 2xl:grid-cols-6 2xl:gap-x-0">
          {items.map(({ icon: Icon, title, sub }) => (
            <li key={title} className="flex flex-col gap-1.5 sm:flex-row sm:gap-3 2xl:border-l 2xl:border-wood-300/60 2xl:px-6 2xl:first:border-l-0 2xl:first:pl-0">
              <Icon className="mt-0.5 size-5 shrink-0 text-wood-700" />
              <span className="min-w-0 leading-snug">
                <span className="block text-base font-bold text-wood-900">{noOrphan(title)}</span>
                <span className="mt-0.5 block text-[14px] text-muted">{noOrphan(sub)}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
