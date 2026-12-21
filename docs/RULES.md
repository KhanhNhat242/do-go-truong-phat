# RULES — Quy tắc bắt buộc cho dự án "Đồ Gỗ Trường Phát"

> Áp dụng cho **mọi người và mọi AI agent** khi viết code, thêm nội dung, sửa thiết kế trong repo này.
> Nguồn yêu cầu: [REQUIREMENTS.md](REQUIREMENTS.md). Rules này và REQUIREMENTS.md mâu thuẫn ở đâu thì **REQUIREMENTS.md thắng**. Nếu thấy mâu thuẫn, sửa lại cho khớp.

---

## R1. Phạm vi: chỉ làm những gì có trong yêu cầu

1. Trước khi làm bất cứ thứ gì, đọc [REQUIREMENTS.md](REQUIREMENTS.md).
2. Mỗi thay đổi phải gắn được với một mục cụ thể (ví dụ `FR-01`, `Mục 7`, `Mục 9.1`). Ghi ID đó trong mô tả commit/PR. Nếu component phục vụ một FR thì ghi ID trong comment đầu file.
3. Không tự thêm tính năng nằm trong REQUIREMENTS mục 8.3 (giỏ hàng, thanh toán, đăng nhập, đa ngôn ngữ, blog...) và không tự thêm tính năng ngoài phạm vi.
4. Muốn thêm hoặc đổi yêu cầu: cập nhật **REQUIREMENTS.md mục 12 (Nhật ký thay đổi)** trước, ghi ngày, người yêu cầu và mục bị ảnh hưởng, rồi mới code.
5. Không sửa các mục gắn **[PHIẾU]** nếu sale chưa xác nhận.

## R2. Không bịa dữ liệu (quy tắc quan trọng nhất)

1. **Không** tự tạo ra: giá, địa chỉ, giờ mở cửa, tên người, lời đánh giá/testimonial, số lượng khách, năm thành lập, chứng nhận, thời hạn khuyến mãi, điều kiện trả góp, phạm vi giao hàng.
2. Số liệu USP dùng **đúng nguyên văn** như REQUIREMENTS mục 7: "2 cửa hàng", "19K người theo dõi", "92% đề xuất (28 đánh giá)", "bảo hành **đến** 5 năm", "trên 20 triệu giảm 3%, trên 30 triệu giảm 5%". Không làm tròn, không phóng đại, không đổi cách diễn đạt làm sai nghĩa.
3. Thông tin còn thiếu ([CHỜ XÁC NHẬN]) thì:
   - Trong data: để `null` hoặc chuỗi placeholder rõ ràng, kèm comment `// TODO(sale): <câu hỏi Qx trong REQUIREMENTS mục 11>`.
   - Trên giao diện: dùng cách hiển thị trung tính, không gây hiểu nhầm. Ví dụ giá trống thì hiện **"Liên hệ báo giá"**; địa chỉ trống thì hiện **"Đang cập nhật"**.
   - Không dùng chữ "Lorem ipsum".
4. Muốn biết còn bao nhiêu chỗ chờ xác nhận: `grep -rn "TODO(sale)"`.

## R3. Dữ liệu tập trung, không hard-code rải rác

1. Mọi thông tin doanh nghiệp (tên, SĐT, Zalo, Facebook, cửa hàng, USP, khuyến mãi) nằm ở **`data/site.ts`**.
2. Danh mục và sản phẩm nằm ở **`data/products.ts`**, theo đúng type `Product` ở REQUIREMENTS mục 5.2. Type đặt trong `data/types.ts`.
3. Component **không** được viết cứng SĐT, link, số %, số tiền. Luôn import từ `data/`.
4. Logic tính mức giảm KM Tết viết **một chỗ duy nhất** (`lib/promo.ts`), đúng bậc ở REQUIREMENTS 8.2.
5. SĐT hiển thị theo dạng `093 126 85 43`; link dùng `tel:0931268543` và `https://zalo.me/0931268543`.

## R4. Ngôn ngữ & nội dung

1. Chỉ **tiếng Việt có dấu**, đúng chính tả. `<html lang="vi">`.
2. Tên thương hiệu luôn viết là **"Đồ Gỗ Trường Phát"**.
3. Văn phong gần gũi, rõ ràng, hợp với hộ gia đình An Giang. Gọi khách là "anh/chị" hoặc "quý khách", dùng thống nhất một kiểu trong toàn site.
4. Tiền tệ viết `20.000.000đ` hoặc `20 triệu`. Kích thước dùng `m`/`cm`, ví dụ `1m6 x 2m`.
5. Thông báo lỗi, nhãn nút, alt ảnh, metadata SEO đều bằng tiếng Việt.

## R5. Thiết kế

1. Chỉ dùng màu từ token ở REQUIREMENTS mục 9.1, khai báo trong `app/globals.css` (`@theme`). Không viết mã hex trực tiếp trong component.
2. **Đỏ/vàng (`promo-red`, `promo-yellow`) chỉ dùng cho khuyến mãi** (khối KM Tết, badge giảm giá, nhãn trả góp 0%). Không dùng cho nút thường, tiêu đề hay nền chung.
3. Nền trắng là chủ đạo, xen kẽ section be/kem. **Không bật dark mode.**
4. **Mobile-first**: viết class Tailwind cho mobile trước, rồi `sm:`/`md:`/`lg:`. Kiểm tra ở 360px, 768px, 1280px. Không có cuộn ngang. Vùng chạm ≥ 44px.
5. Ưu tiên ảnh sản phẩm thật, cỡ lớn, nhiều ảnh (theo phiếu: "nhiều ảnh sản phẩm").
6. Animation dùng hệ `data-reveal` sẵn có trong `globals.css` và phải tôn trọng `prefers-reduced-motion`. Không thêm thư viện animation mới nếu chưa có lý do.
7. Mỗi trang phải có ít nhất một CTA bán hàng (Gọi / Zalo / Đặt đóng) xem được mà không cần cuộn nhiều. Thanh CTA dính đáy trên mobile.
8. **Không để 1 chữ rơi xuống dòng cuối** ở mọi đoạn chữ, tiêu đề, nhãn, chú thích, trên cả desktop, tablet và mobile. Cách làm:
   - Mọi chuỗi hiển thị có từ 3 chữ trở lên phải đi qua `noOrphan()` ở `lib/text.ts`. Hàm này nối 2 chữ cuối bằng khoảng trắng không ngắt dòng.
   - `globals.css` đã đặt sẵn `text-wrap: balance` cho tiêu đề và `pretty` cho đoạn văn. Không được ghi đè.
   - Nút bấm và chip dùng `whitespace-nowrap`.
9. **Không có khoảng trống thừa**, kể cả trên màn hình lớn:
   - Khung nội dung dùng `components/ui/Container.tsx` (1440px, mở rộng lên 1600px từ mốc 2xl). Nền section luôn phủ hết chiều ngang.
   - Lưới phải khít đủ hàng ở mọi số cột. Nếu không chia hết thì lấp bằng thẻ CTA (xem `FillerCard` trong `ProductCatalog.tsx`), hoặc chọn số mục chia hết (ví dụ 8 thẻ cho lưới 2/4 cột, 9 ảnh cho lưới bento).
   - Hai cột lệch chiều cao thì làm cột ngắn hơn cố định khi cuộn (`sticky`), hoặc bổ sung ảnh thật cho đầy.
10. **Hero trang chủ cao vừa đúng 1 màn hình:** mobile = `100svh − header (64px) − thanh CTA (56px)`, desktop = `100svh − header (76px)`.
11. **Khoảng cách chuẩn** (REQUIREMENTS 9.4). Các mốc cố định, không tự đặt giá trị khác:
    - Padding dọc của section: mobile 56–68px (`py-14`, `py-15`), desktop 88–104px (`lg:py-22`, `lg:py-24`).
    - Từ tiêu đề section tới nội dung: 24–28px trên mobile, 40px trên desktop. `SectionHeading` đã xử lý sẵn.
    - Khoảng cách giữa các thẻ trong lưới: 14–16px trên mobile (`gap-3.5`, `sm:gap-4`), 24px trên desktop (`lg:gap-6`).
    - Thẻ: bo góc 12px, viền 1px màu `line`.
    - Nền section luân phiên trắng → kem → trắng. Riêng khối KM Tết dùng nền đỏ.
12. Trước khi giao, chạy kiểm tra trên trình duyệt ở 360, 390, 768, 1024, 1280, 1440 và 1920px. Ba điều phải đạt: không có chữ mồ côi, không cuộn ngang, Hero vừa 1 màn hình.
13. **Bộ style** theo REQUIREMENTS 9.5: Flat + Nature Distilled + Bento + Micro-interactions + Accessible.
    - **Không** dùng hoạ tiết trang trí (vân gỗ, chấm, grain), quầng sáng `blur-3xl`, bóng đổ sâu, hiệu ứng 3D.
    - Phản hồi khi nhấn dùng class `.press`. Thẻ **bấm được** dùng `.lift`; thẻ tĩnh để phẳng, không nhấc khi hover. Ảnh phóng khi hover thì bọc trong `.bento-img`, không gắn chung với `.reveal-zoom`.
    - Viền ô nhập, chip chọn, nút viền: tối thiểu `wood-500` (≥ 3:1). Không dùng `line` làm viền cho thành phần bấm được.
    - Chữ nội dung ≥ 16px. Nhãn phụ tối thiểu 13px.
    - Chống "AI slop" theo REQUIREMENTS 9.5: không eyebrow trên tiêu đề, không hàng thẻ icon-tiêu đề-mô tả giống nhau, không badge/thẻ/ảnh nổi trang trí, không hộp số liệu, không khung lồng khung.
14. **Màu Tết** theo bảng ở REQUIREMENTS 9.1. Khối KM Tết luôn kiểm tra cờ `tetPromo.enabled`, không hard-code hiển thị.

## R6. Ảnh & tài nguyên

1. Ảnh lấy từ folder Drive trong REQUIREMENTS mục 3. Không dùng ảnh stock cho **ảnh giao hàng thực tế** (FR-03) hay ảnh sản phẩm của khách.
2. Lưu trong `public/images/<nhóm>/` với nhóm là `logo`, `products/<slug>`, `delivery`, `stores`, `banners`. Tên file **kebab-case, không dấu, không khoảng trắng**, ví dụ `giuong-go-soi-1m6-01.webp`.
3. Ưu tiên `.webp`, cạnh dài ≤ 2000px. Luôn hiển thị bằng `next/image` với `alt` tiếng Việt mô tả đúng nội dung ảnh và có `sizes` phù hợp.
4. Logo thật được tách nền tròn thành `public/images/logo/logo-tp.png`, kèm favicon `app/icon.png` và `app/apple-icon.png`. Logo tạm `temp-logo.png` đã xoá.
5. Ảnh mới phải xử lý qua `scripts/process-images.py`: crop, đổi sang webp, đặt tên chuẩn, và sinh lại `data/product-image-sizes.ts`. Ảnh gốc giữ nguyên trong `public/images/library/`.
6. Ưu tiên dùng ảnh có sẵn. Chỉ tạo ảnh mới khi kho không có ảnh phù hợp. Tuyệt đối không tạo ảnh thay cho ảnh sản phẩm hoặc ảnh giao hàng thật.

## R7. Kỹ thuật (Next.js 16 / React 19 / Tailwind 4 / antd 6)

1. **Next.js trong repo là bản 16.4.6, khác kiến thức cũ.** Trước khi dùng một API Next.js, đọc docs trong `node_modules/next/dist/docs/` (nếu có) hoặc type trong `node_modules/next`. Làm theo các cảnh báo deprecation. Lưu ý `next.config.ts` đang bật `cacheComponents` và `partialPrefetching`.
2. App Router, route tiếng Việt không dấu theo REQUIREMENTS mục 10.
3. **Server Component là mặc định.** Chỉ thêm `'use client'` khi thực sự cần state, event hoặc browser API (form, lightbox, menu mobile...), và tách phần client ra thành component nhỏ nhất có thể.
4. Styling bằng **Tailwind**. **antd** chỉ dùng cho các widget phức tạp (Form + validate, Modal, Image preview, Select...). Theme của antd (`ConfigProvider`) phải dùng cùng token màu ở R5.
5. Cấu trúc thư mục:
   ```
   app/            route, layout, metadata
   components/     UI dùng lại: ui/, layout/, home/ (section trang chủ), product/, gallery/, promo/, stores/, forms/
   data/           site.ts, products.ts, types.ts: nguồn dữ liệu duy nhất
   lib/            hàm thuần (promo.ts, format.ts, ...)
   public/images/  ảnh theo R6
   docs/           REQUIREMENTS.md, RULES.md
   ```
6. TypeScript strict, không dùng `any`. Mỗi trang có `metadata` riêng bằng tiếng Việt (title, description, Open Graph).
7. Không thêm dependency mới nếu chưa nêu lý do trong mô tả thay đổi.
8. Không commit secret, `.env`. Thông tin nhận form (nếu có) đặt trong biến môi trường.

## R8. Form (FR-01)

1. Đủ trường và validate theo REQUIREMENTS 8.1. SĐT Việt Nam phải đủ 10 số, bắt đầu bằng `0`, chấp nhận khoảng trắng.
2. Báo lỗi tiếng Việt, dễ hiểu.
3. Khi chưa có backend: hiện màn hình cảm ơn kèm nút Gọi/Zalo. **Không** ghi "Đã gửi thành công tới cửa hàng" nếu thực tế dữ liệu không được gửi đi. Đặt `TODO(sale): Q9`.

## R9. Chất lượng & truy cập

1. `npm run lint` và `npm run build` phải chạy qua, không có lỗi.
2. Ảnh có alt; nút và link có nhãn rõ (icon-only phải có `aria-label`); tương phản đạt WCAG AA.
3. Một trang chỉ có một `<h1>`, các heading đúng thứ tự.

## R10. Definition of Done (trước khi điền "Xong - chờ sale gửi")

- [ ] Đủ 5 chức năng FR-01 → FR-05 theo tiêu chí ở REQUIREMENTS mục 8.
- [ ] Toàn bộ USP và khuyến mãi hiển thị **đúng nguyên văn** (R2.2).
- [ ] Không có dữ liệu bịa. Mọi chỗ thiếu đều có `TODO(sale)` và hiển thị trung tính.
- [ ] Đã kiểm tra trên mobile 360px: không cuộn ngang, CTA Gọi/Zalo luôn bấm được.
- [ ] Màu đỏ/vàng chỉ xuất hiện ở khuyến mãi.
- [ ] `lint` và `build` đều qua. Demo đã deploy, có link.
- [ ] Đã cập nhật REQUIREMENTS mục 11 (câu hỏi còn mở) và mục 12 (nhật ký thay đổi).
- [ ] Đã điền đủ **4 ô vàng** trên phiếu (REQUIREMENTS 1.1).

## R11. Cập nhật tài liệu

- Sale trả lời câu hỏi: cập nhật REQUIREMENTS mục 11, mục liên quan, và `data/`, **trong cùng một thay đổi**.
- Đổi rules: sửa file này và ghi lý do vào REQUIREMENTS mục 12.
