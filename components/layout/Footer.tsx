import Link from "next/link";
import { PENDING, nav, site, stores } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { FacebookIcon, MapPinIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-wood-900 pb-24 pt-11 text-white/80 lg:pb-14 lg:pt-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-12">
          <div className="max-w-sm">
            <Logo tone="light" size={56} />
            <p className="mt-5 text-[15px] leading-relaxed">
              {noOrphan(
                "Giường, tủ quần áo, bàn ghế gỗ cho gia đình An Giang. Hàng có sẵn, nhận đóng theo yêu cầu, miễn phí vận chuyển và lắp đặt, trả góp 0%.",
              )}
            </p>
            <div className="mt-5 flex gap-2.5">
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook Đồ Gỗ Trường Phát" className="press inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <FacebookIcon className="size-5" />
              </a>
              <a href={site.zalo} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo" className="press inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20">
                <ZaloIcon className="size-6" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-[15px] font-bold uppercase tracking-[0.12em] text-white">Danh mục</h3>
            <ul className="mt-4 space-y-1">
              {[{ href: "/", label: "Trang chủ" }, ...nav].map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="inline-flex min-h-10 items-center text-[15px] transition hover:text-white">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {stores.map((s) => (
            <div key={s.id}>
              <h3 className="text-[15px] font-bold uppercase tracking-[0.12em] text-white">{s.name}</h3>
              <ul className="mt-4 space-y-3 text-[15px]">
                <li className="flex gap-2.5">
                  <MapPinIcon className="mt-0.5 size-[18px] shrink-0 text-wood-300" />
                  <span>{s.address ?? `${s.city} – địa chỉ ${PENDING.info.toLowerCase()}`}</span>
                </li>
                <li className="flex gap-2.5">
                  <PhoneIcon className="mt-0.5 size-[18px] shrink-0 text-wood-300" />
                  <a href={site.phone.tel} className="transition hover:text-white">{site.phone.display}</a>
                </li>
                <li>
                  <a href={s.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center font-semibold text-white underline decoration-white/30 underline-offset-4 hover:decoration-white">
                    Chỉ đường Google Maps
                  </a>
                </li>
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/15 pt-6 text-[14px] text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© {site.name}. Long Xuyên · Châu Đốc, An Giang.</p>
          <p>Gọi / Zalo: {site.phone.display}</p>
        </div>
      </Container>
    </footer>
  );
}
