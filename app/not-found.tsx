import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneIcon } from "@/components/ui/Icons";
import { site } from "@/data/site";

export default function NotFound() {
  return (
    <section className="bg-cream-100 py-24 lg:py-32">
      <Container className="flex flex-col items-center text-center">
        <p className="text-[72px] font-extrabold leading-none text-wood-300 sm:text-[96px]">404</p>
        <h1 className="mt-4 text-[28px] font-bold text-wood-900 sm:text-[36px]">Không tìm thấy trang này</h1>
        <p className="mt-3 max-w-md text-muted">Trang có thể đã đổi địa chỉ. Mời anh/chị xem sản phẩm hoặc gọi cửa hàng.</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/san-pham" size="lg">Xem sản phẩm</ButtonLink>
          <ButtonLink href={site.phone.tel} variant="outline" size="lg">
            <PhoneIcon className="size-5" /> {site.phone.display}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
