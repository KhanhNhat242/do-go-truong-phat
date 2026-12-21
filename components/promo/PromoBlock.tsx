// FR-02 — Khối khuyến mãi Tết & trả góp. Nền đỏ chỉ dùng ở đây (RULES R5.2).
// Hai tấm vé xếp so le, nổi bồng bềnh trên nền đỏ (FloatingTickets + PromoTicket): cả tấm vé là liên kết.
// - Vé 1: bậc giảm KM Tết → gọi điện nhận ưu đãi.
// - Vé 2: trả góp 0% + miễn phí vận chuyển và lắp đặt → chat Zalo.
// Số liệu lấy từ data/site.ts (tetPromo, site); không ghi thời hạn / điều kiện chưa xác nhận (Q6, Q7, Q8).
import { site, tetPromo } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, TruckIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";
import { PromoTicket } from "./PromoTicket";
import { FloatingTickets } from "./FloatingTickets";

const ticketLink =
  "press grid focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-white";

export function PromoBlock({ showMoreLink = true }: { showMoreLink?: boolean }) {
  const [t1, t2] = tetPromo.tiers;
  // "Miễn phí vận chuyển và lắp đặt" → 2 vế quanh icon xe giao hàng
  const [shipA, shipB] = tetPromo.freeShipping.split(" và ");

  return (
    <section
      id="khuyen-mai-tet"
      aria-labelledby="km-tet-title"
      className="relative overflow-x-clip bg-promo-red py-14 text-white lg:py-22"
    >
      <Container>
        <SectionHeading
          id="km-tet-title"
          title={`${tetPromo.title}: mua càng nhiều, giảm càng nhiều`}
          tone="light"
          align="center"
        />

        <FloatingTickets
          tickets={[
            <a
              key="km"
              href={site.phone.tel}
              aria-label={`Gọi ${site.phone.display} nhận ưu đãi Tết: ${t1.label.toLowerCase()} giảm ${t1.percent}%, ${t2.label.toLowerCase()} giảm ${t2.percent}%`}
              className={ticketLink}
            >
              <PromoTicket
                id="ve-km-tet"
                side={tetPromo.title}
                caption="Hoá đơn càng lớn"
                title={`Giảm ${t1.percent}% & ${t2.percent}%`}
                info={[
                  <span key="a">
                    {noOrphan(t1.label)} <b className="text-promo-red">−{t1.percent}%</b>
                  </span>,
                  <span key="b">
                    {noOrphan(t2.label)} <b className="text-promo-red">−{t2.percent}%</b>
                  </span>,
                ]}
                mid="&"
                foot={noOrphan("Không cộng dồn. Gọi ngay để nhận ưu đãi")}
                sealRing={`${tetPromo.installment} • ${tetPromo.freeShipping} • `}
                sealText={["Ưu đãi", "Tết"]}
                stubNote={site.phone.display}
              />
            </a>,
            <a
              key="tra-gop"
              href={site.zalo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Chat Zalo ${site.phone.display}: ${tetPromo.installment}, ${tetPromo.freeShipping.toLowerCase()}`}
              className={ticketLink}
            >
              <PromoTicket
                id="ve-tra-gop"
                side="Mua sỉ & lẻ"
                caption="Thanh toán nhẹ nhàng"
                title={tetPromo.installment}
                info={[noOrphan(shipA), noOrphan(`và ${shipB}`)]}
                mid={<TruckIcon />}
                foot={noOrphan("Chat Zalo để được tư vấn và báo giá")}
                sealRing={`${site.name} • Long Xuyên • Châu Đốc • `}
                sealText={["Chat", "Zalo"]}
                stubNote={site.phone.display}
              />
            </a>,
          ]}
        />


      </Container>
    </section>
  );
}
