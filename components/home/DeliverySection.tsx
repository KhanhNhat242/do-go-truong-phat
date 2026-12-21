// Trang chủ – Section 6: Ảnh giao hàng thực tế (FR-03)
import { deliveryGallery } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export function DeliverySection() {
  return (
    <section id="anh-giao-hang" aria-labelledby="giao-hang-title" className="bg-white py-15 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="giao-hang-title"
          title="Ảnh giao hàng, lắp đặt thực tế"
          description="Ảnh chụp thật khi Trường Phát giao hàng và lắp đặt tại nhà khách. Bấm vào ảnh để xem lớn."
        />
        <GalleryGrid items={deliveryGallery} visible={9} />
      </Container>
    </section>
  );
}
