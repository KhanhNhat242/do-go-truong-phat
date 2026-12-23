// Trang chủ – Section 6: Ảnh giao hàng thực tế (FR-03)
// Bố cục scrapbook theo ảnh mẫu (yêu cầu chủ dự án 23/12/2026): cụm ảnh thật nhiều cỡ trải hết bề ngang,
// tiêu đề nằm trong khoảng trống phía trên giữa cụm ảnh, chú thích nhỏ đặt sát bên ngoài ảnh (CollageGallery).
import { deliveryCollage } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { CollageGallery } from "@/components/gallery/CollageGallery";

/** Dòng chữ hoa lớn của tiêu đề: mobile cỡ px, lg+ theo bề ngang khung cụm ảnh (cqw) */
const BIG =
  "block whitespace-nowrap text-[44px] font-light uppercase leading-[0.98] tracking-[-0.02em] sm:text-[60px] lg:text-[clamp(32px,4.1cqw,58px)]";

export function DeliverySection() {
  return (
    <section id="anh-giao-hang" aria-labelledby="giao-hang-title" className="overflow-x-clip bg-white py-15 md:py-20 lg:py-24">
      <Container>
        <CollageGallery
          items={deliveryCollage}
          description="Ảnh chụp thật khi Trường Phát giao hàng và lắp đặt tại nhà khách."
          title={
            <h2 id="giao-hang-title" className="text-wood-900 lg:pl-[1.5cqw]">
              <span className="block text-[22px] font-light italic text-wood-700 sm:text-[26px] lg:text-[clamp(18px,2.1cqw,30px)]">
                Ảnh thật khi
              </span>
              <span className={`mt-1 ${BIG}`}>Giao hàng</span>
              <span className={BIG}>&amp; lắp đặt</span>
            </h2>
          }
        />
      </Container>
    </section>
  );
}
