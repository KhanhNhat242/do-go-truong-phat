// Trang chủ – Section 6: Ảnh giao hàng thực tế (FR-03)
// Bố cục theo ảnh mẫu tạp chí: tiêu đề lớn bên trái, cụm 12 ảnh thật xếp so le bên phải (CollageGallery).
import { deliveryCollage } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { CollageGallery } from "@/components/gallery/CollageGallery";
import { noOrphan } from "@/lib/text";

export function DeliverySection() {
  return (
    <section id="anh-giao-hang" aria-labelledby="giao-hang-title" className="overflow-x-clip bg-white py-15 md:py-20 lg:py-24">
      <Container className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:items-center lg:gap-12 xl:gap-16">
        <div data-reveal="up" className="lg:pb-[8%]">
          <h2 id="giao-hang-title" className="text-wood-900">
            <span className="block text-[22px] font-light italic text-wood-700 sm:text-[26px] lg:text-[clamp(24px,2.2vw,34px)]">
              Ảnh thật khi
            </span>
            <span className="mt-1 block whitespace-nowrap text-[44px] font-light uppercase leading-[0.98] tracking-[-0.02em] sm:text-[60px] lg:text-[clamp(44px,4vw,64px)]">
              Giao hàng
            </span>
            <span className="block whitespace-nowrap text-[44px] font-light uppercase leading-[0.98] tracking-[-0.02em] sm:text-[60px] lg:text-[clamp(44px,4vw,64px)]">
              &amp; lắp đặt
            </span>
          </h2>
          <p className="mt-5 max-w-sm text-base text-muted lg:mt-7">
            {noOrphan("Ảnh chụp thật khi Trường Phát giao hàng và lắp đặt tại nhà khách.")}
          </p>
        </div>

        <CollageGallery items={deliveryCollage} />
      </Container>
    </section>
  );
}
