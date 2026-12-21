import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { HammerIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

/** Dải kêu gọi cuối trang (RULES R5.7) */
export function CtaBand({
  title = "Cần tư vấn chọn mẫu, báo giá nhanh?",
  description = "Gọi hoặc nhắn Zalo cho Trường Phát, gửi kèm ảnh mẫu hoặc kích thước phòng để được tư vấn.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="border-t border-line bg-cream-200 py-14 lg:py-22">
      <Container className="lg:flex lg:items-end lg:justify-between lg:gap-12">
        <div className="max-w-2xl" data-reveal="up">
          <h2 className="text-[26px] font-bold leading-tight tracking-[-0.015em] text-wood-900 sm:text-[32px] lg:text-[36px]">{noOrphan(title)}</h2>
          <p className="mt-3 text-base text-muted sm:text-[17px]">{noOrphan(description)}</p>
        </div>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0" data-reveal="up">
          <ButtonLink href={site.phone.tel} size="lg">
            <PhoneIcon className="size-5" /> {site.phone.display}
          </ButtonLink>
          <ButtonLink href={site.zalo} variant="outline" size="lg">
            <ZaloIcon className="size-6" /> Chat Zalo
          </ButtonLink>
          <ButtonLink href="/dong-do-theo-yeu-cau#dat-dong" variant="outline" size="lg">
            <HammerIcon className="size-5" /> Đặt đóng
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
