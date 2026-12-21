// Trang chủ — REQUIREMENTS mục 10. Nền luân phiên: trắng → kem → trắng → kem nhạt → đỏ KM → trắng → kem → trắng → footer nâu
import { Hero } from "@/components/home/Hero";
import { UspStrip } from "@/components/home/UspStrip";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { PromoBlock } from "@/components/promo/PromoBlock";
import { DeliverySection } from "@/components/home/DeliverySection";
import { FacebookProof } from "@/components/home/FacebookProof";
import { StoresSection } from "@/components/home/StoresSection";
import { tetPromo } from "@/data/site";

export default function Home() {
  return (
    <>
      <Hero />
      {/* <UspStrip /> */}
      <CategoryGrid />
      <FeaturedProducts />
      {/* FR-02: khối KM Tết bật/tắt bằng dữ liệu (data/site.ts → tetPromo.enabled) */}
      {tetPromo.enabled && <PromoBlock />}
      <DeliverySection />
      {/* <FacebookProof /> */}
      <StoresSection />
    </>
  );
}
