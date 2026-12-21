// FR-04 — 1 thẻ cửa hàng + bản đồ. Địa chỉ/giờ chưa có → "Đang cập nhật" (RULES R2.3)
import type { CSSProperties } from "react";
import { PENDING, site } from "@/data/site";
import type { Store } from "@/data/types";
import { ButtonLink } from "@/components/ui/Button";
import { ClockIcon, DirectionsIcon, MapPinIcon, PhoneIcon } from "@/components/ui/Icons";

export function StoreCard({ store, index = 0, mapHeight = "h-64 sm:h-72 lg:h-80" }: { store: Store; index?: number; mapHeight?: string }) {
  return (
    <article
      data-reveal="up"
      style={{ "--reveal-delay": `${index * 120}ms` } as CSSProperties}
      className="flex flex-col overflow-hidden rounded-[12px] border border-line bg-white"
    >
      <div className={`relative ${mapHeight} bg-cream-200`}>
        <div aria-hidden className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-wood-700">
          <MapPinIcon className="size-10" />
          <span className="text-[14px] font-semibold">Đang tải bản đồ…</span>
        </div>
        <iframe
          title={`Bản đồ ${store.name}`}
          src={store.embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
          allowFullScreen
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-bold text-wood-900">{store.name}</h3>
        <p className="mt-0.5 text-[15px] text-muted">{store.city}</p>
        <ul className="mt-3.5 space-y-2.5 text-[15px]">
          <li className="flex gap-2.5">
            <MapPinIcon className="mt-0.5 size-[18px] shrink-0 text-wood-700" />
            <span>
              <span className="text-muted">Địa chỉ: </span>
              {store.address ?? PENDING.info}
            </span>
          </li>
          <li className="flex gap-2.5">
            <ClockIcon className="mt-0.5 size-[18px] shrink-0 text-wood-700" />
            <span>
              <span className="text-muted">Giờ mở cửa: </span>
              {store.hours ?? PENDING.info}
            </span>
          </li>
          <li className="flex gap-2.5">
            <PhoneIcon className="mt-0.5 size-[18px] shrink-0 text-wood-700" />
            <span>
              <span className="text-muted">Gọi / Zalo: </span>
              <a href={site.phone.tel} className="font-semibold text-wood-900">{site.phone.display}</a>
            </span>
          </li>
        </ul>
        <div className="mt-auto grid grid-cols-2 gap-2.5 pt-5">
          <ButtonLink href={store.directionsUrl} variant="primary">
            <DirectionsIcon className="size-[18px]" /> Chỉ đường
          </ButtonLink>
          <ButtonLink href={site.phone.tel} variant="outline">
            <PhoneIcon className="size-[18px]" /> Gọi ngay
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
