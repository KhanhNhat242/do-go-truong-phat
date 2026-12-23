# TÀI LIỆU YÊU CẦU — Website demo "Đồ Gỗ Trường Phát"

> **Nguồn:** Phiếu DEV 109 (file `do-go-truong-phat.pdf`), do sale ghi.
> **Vai trò của file này:** đây là **nguồn sự thật duy nhất** về phạm vi và nội dung dự án. Mọi code, nội dung, thiết kế phải truy được về một mục trong file này. Rules làm việc nằm ở [RULES.md](RULES.md).
>
> Quy ước trong file:
> - **[PHIẾU]** = nguyên văn / đúng nghĩa từ phiếu sale. Không được tự ý sửa.
> - **[ĐỀ XUẤT]** = dev suy ra hoặc đề xuất để hoàn thiện demo. Được phép điều chỉnh, nhưng phải ghi lại vào mục 12.
> - **[CHỜ XÁC NHẬN]** = phiếu chưa có hoặc chưa rõ. Không được bịa; dùng placeholder theo [RULES.md](RULES.md) mục R2.

---

## 1. Thông tin phiếu

| Trường | Giá trị | Ghi chú |
|---|---|---|
| Số phiếu (STT) | **109** | [PHIẾU] |
| Ngày giao hồ sơ | **18/12/2026** | [PHIẾU] |
| Sale phụ trách | **Ngọc Ánh** | [PHIẾU] |
| Mã DN (file sale) | **DN0066** | [PHIẾU] |
| Hạn giao demo | _(trống)_ | [CHỜ XÁC NHẬN]: phiếu ghi "Nhắc: **SALE GHI HẠN**", sale chưa ghi hạn |
| Ưu tiên (GĐ chọn) | _(trống)_ | [CHỜ XÁC NHẬN] |
| Khách đồng ý xem demo? (bắt buộc) | _(trống)_ | [CHỜ XÁC NHẬN]: trường bắt buộc nhưng sale chưa điền |
| Ngày gửi khách | _(trống)_ | Sale điền sau |
| Phản hồi của khách | _(trống)_ | Sale điền sau |

### 1.1. Các ô dev phải điền (ô vàng trên phiếu)

Đầu phiếu ghi "Dev điền 3 ô vàng" nhưng thực tế có **4 ô vàng**. Dev điền đủ cả 4:

1. **Dev phụ trách**: chọn tên.
2. **Trạng thái demo**: chọn trạng thái.
3. **Link demo**: dán link demo đã deploy.
4. **Trạng thái gửi sale**: chọn **"Xong - chờ sale gửi"** khi demo hoàn tất thì phiếu tự đóng.

> Chỉ chọn "Xong - chờ sale gửi" khi đã qua toàn bộ checklist ở [RULES.md](RULES.md) mục R10.

---

## 2. Thông tin doanh nghiệp

| Trường | Giá trị | Ghi chú |
|---|---|---|
| Tên doanh nghiệp | **Đồ Gỗ Trường Phát** | [PHIẾU]. Viết đúng chính tả, có dấu, viết hoa như trên |
| Ngành | Nội thất / Xây dựng | [PHIẾU] |
| Tỉnh / TP | Long Xuyên | [PHIẾU]. Long Xuyên thuộc tỉnh An Giang |
| Người liên hệ | _(trống)_ | [CHỜ XÁC NHẬN] |
| SĐT / Zalo | **093 126 85 43** | [PHIẾU]. Link gọi: `tel:0931268543`; Zalo: `https://zalo.me/0931268543` |
| Facebook Page | https://www.facebook.com/dogotruongphat | [PHIẾU] |
| Google Maps | https://maps.app.goo.gl/Zhoye9xpN9XW41M77 | [PHIẾU]. Trong PDF link bị xuống dòng ("…XW41M" + "77"), link đầy đủ như bên trái. Chưa rõ đây là cửa hàng nào trong 2 cửa hàng |
| Website hiện tại | _(không có)_ | Làm website mới |

### 2.1. Hệ thống cửa hàng

| Cửa hàng | Địa chỉ | Link Maps | Giờ mở cửa | SĐT riêng |
|---|---|---|---|---|
| Long Xuyên | 19/6A Trần Hưng Đạo, Long Xuyên, An Giang (chủ dự án, 23/12/2026) | Tìm theo địa chỉ | 07:30 – 21:00, cả 7 ngày (chủ dự án, 23/12/2026) | [CHỜ XÁC NHẬN] |
| Châu Đốc | 299 Hoàng Diệu, khóm Châu Long 3, Châu Đốc, An Giang (chủ dự án, 23/12/2026) | Tìm theo địa chỉ | 08:00 – 20:00, cả 7 ngày (chủ dự án, 23/12/2026) | [CHỜ XÁC NHẬN] |

---

## 3. Tài nguyên (asset)

| Loại | Link | Ghi chú |
|---|---|---|
| Logo (bắt buộc) | https://drive.google.com/file/d/1f-fXpAyOFCVpCp2kaea0VI5eU3vrTBvS/view?usp=sharing | Trong PDF link bị xuống dòng sau `1f-`. Bản trích text làm mất dấu `-` (`1ffXpAy…`). **Thử bản có `-` trước.** Đã có logo thật: `public/images/logo/logo-tp.png` (tách nền tròn) |
| Ảnh / tư liệu (bắt buộc) | https://drive.google.com/drive/folders/1C_S5RigOQYAblraobILI6RwVjIeo0Hs5?usp=drive_link | Nguồn ảnh sản phẩm và ảnh giao hàng thực tế. Ưu tiên ảnh thật trong folder này |

---

## 4. Mục tiêu website

- **Mục tiêu chính: BÁN HÀNG** [PHIẾU].
  → Mọi trang phải dẫn khách tới hành động mua/liên hệ: **Gọi điện, Chat Zalo, Gửi form đặt đóng, Xem cửa hàng gần nhất**. [ĐỀ XUẤT]
- Ngôn ngữ: **chỉ Tiếng Việt** [PHIẾU]. Không làm đa ngôn ngữ.

---

## 5. Sản phẩm / dịch vụ chính [PHIẾU]

1. **Giường ngủ gỗ và combo phòng ngủ** (giường + tủ quần áo 4–5 cánh).
2. **Tủ quần áo gỗ** nhiều kích thước, nhiều màu gỗ.
3. **Đồ gỗ tự nhiên giá rẻ cho phòng khách, phòng ăn.** ⚠ Phiếu ghi "_sale xác nhận danh mục cụ thể_", nên danh mục con [CHỜ XÁC NHẬN]. Tạm thời chỉ dùng 2 nhóm "Phòng khách" và "Phòng ăn", không tự đặt tên sản phẩm cụ thể như "sofa gỗ X".
4. **Nhận đóng đồ gỗ theo yêu cầu.**
5. **Bán sỉ và lẻ, có trả góp 0%.**

### 5.1. Danh mục sản phẩm [ĐỀ XUẤT dựa trên mục 5]

| Slug | Tên danh mục | Nguồn |
|---|---|---|
| `giuong-ngu` | Giường ngủ gỗ | Mục 5.1 |
| `combo-phong-ngu` | Combo phòng ngủ (giường + tủ 4–5 cánh) | Mục 5.1 |
| `tu-quan-ao` | Tủ quần áo gỗ | Mục 5.2 |
| `phong-khach` | Đồ gỗ phòng khách | Mục 5.3 [CHỜ XÁC NHẬN chi tiết] |
| `phong-an` | Đồ gỗ phòng ăn | Mục 5.3 [CHỜ XÁC NHẬN chi tiết] |

### 5.2. Mô hình dữ liệu sản phẩm [ĐỀ XUẤT]

Phiếu yêu cầu trang chi tiết có: **ảnh, kích thước, chất liệu, bảo hành**. Các trường này bắt buộc trong model:

```ts
type Product = {
  slug: string;              // kebab-case không dấu, duy nhất
  name: string;              // tiếng Việt có dấu
  category: CategorySlug;    // theo bảng 5.1
  images: { src: string; alt: string }[]; // >= 1 ảnh; alt tiếng Việt
  dimensions: string[];      // BẮT BUỘC [PHIẾU], vd "Ngang 1m6 x Dài 2m"; có thể nhiều kích thước
  material: string;          // BẮT BUỘC [PHIẾU], vd loại gỗ
  warranty: string;          // BẮT BUỘC [PHIẾU], tối đa "5 năm" (xem mục 7)
  colors?: string[];         // màu gỗ (phiếu nhắc "nhiều màu gỗ")
  price?: number | null;     // VND. Không có giá thật thì null, hiển thị "Liên hệ báo giá"
  availability: "co-san" | "dat-theo-yeu-cau" | "ca-hai"; // [PHIẾU] "Hàng có sẵn, nhận đặt theo yêu cầu"
  wholesale?: boolean;       // có bán sỉ
  installment?: boolean;     // áp dụng trả góp 0%
  description?: string;
};
```

> Giá, chất liệu và kích thước cụ thể của từng sản phẩm **chưa có trong phiếu** nên đều là [CHỜ XÁC NHẬN]. Xem quy định placeholder ở RULES R2.

---

## 6. Khách hàng mục tiêu [PHIẾU]

- **Hộ gia đình ở An Giang** (Long Xuyên, Châu Đốc và các xã lân cận) đang **xây, sửa nhà** hoặc **sắm nội thất dịp Tết**.
  - Họ quan tâm: **giá tốt**, **trả góp**, **giao và lắp tận nhà**.
- **Nhóm mua sỉ:** thợ, đại lý, cửa hàng nhỏ.

**Hệ quả với thiết kế** [ĐỀ XUẤT]:
- Đặt giá/khuyến mãi, trả góp 0%, miễn phí giao và lắp ở vị trí nổi bật, xem được ngay mà không phải cuộn sâu.
- Có lối vào riêng cho khách sỉ (vd nút "Mua sỉ / Đại lý" dẫn tới form hoặc Zalo).
- Văn phong gần gũi, dễ hiểu, không dùng thuật ngữ khó. Đối tượng chủ yếu xem trên điện thoại.

---

## 7. Điểm mạnh / USP [PHIẾU] (dùng đúng số liệu, không làm tròn, không phóng đại)

| USP | Nội dung chính xác | Lưu ý khi viết nội dung |
|---|---|---|
| Hệ thống cửa hàng | **2 cửa hàng** ở **Long Xuyên** và **Châu Đốc** | |
| Uy tín Facebook | Page **19K người theo dõi**, **92% đề xuất** trên **28 đánh giá** | Ghi đúng "92% đề xuất (28 đánh giá)". Không đổi thành "5 sao", không viết "hàng nghìn đánh giá" |
| Hàng hoá | **Hàng có sẵn**, **nhận đặt theo yêu cầu** | |
| Bảo hành | **Bảo hành đến 5 năm** | Ghi "**đến** 5 năm" vì không phải mọi sản phẩm đều 5 năm. Không viết "bảo hành 5 năm" cho tất cả |
| Vận chuyển | **Miễn phí vận chuyển và lắp đặt** | Phạm vi khu vực [CHỜ XÁC NHẬN] |
| Thanh toán | **Trả góp 0%** | Điều kiện, kỳ hạn, đối tác [CHỜ XÁC NHẬN] |
| Khuyến mãi Tết | Hoá đơn **trên 20 triệu giảm 3%**; **trên 30 triệu giảm 5%** | Xem mục 8.2 |

---

## 8. Chức năng bắt buộc [PHIẾU]

| ID | Chức năng | Tiêu chí chấp nhận (dev phải đạt) |
|---|---|---|
| **FR-01** | **Form đặt đóng đồ gỗ theo yêu cầu** | Xem 8.1 |
| **FR-02** | **Khối khuyến mãi Tết và trả góp** | Xem 8.2 |
| **FR-03** | **Ảnh giao hàng thực tế** | Có section/gallery riêng gồm ảnh thật lấy từ folder Drive, xem được dạng lightbox, hiển thị tốt trên mobile. Không dùng ảnh stock thay cho ảnh giao hàng |
| **FR-04** | **Bản đồ 2 cửa hàng** | Hiển thị **cả 2** cửa hàng (Long Xuyên, Châu Đốc), mỗi cửa hàng có địa chỉ, nút "Chỉ đường" mở Google Maps, nút gọi. Dữ liệu chưa có thì để placeholder [CHỜ XÁC NHẬN], không bịa địa chỉ |
| **FR-05** | **Trang chi tiết sản phẩm** | Mỗi sản phẩm có trang riêng `/san-pham/[slug]` hiển thị đủ **ảnh (gallery), kích thước, chất liệu, bảo hành**, kèm CTA Gọi / Zalo / Đặt theo yêu cầu |

### 8.1. FR-01: Form đặt đóng theo yêu cầu [ĐỀ XUẤT chi tiết]

- Trường: Họ tên (bắt buộc), **SĐT/Zalo (bắt buộc, kiểm tra định dạng SĐT Việt Nam 10 số)**, Loại sản phẩm muốn đóng (chọn theo danh mục 5.1 + "Khác"), Kích thước mong muốn, Màu gỗ/chất liệu mong muốn, Ngân sách dự kiến (tuỳ chọn), Khu vực giao (tuỳ chọn), Ghi chú, Ảnh mẫu tham khảo (tuỳ chọn), Checkbox "Tôi là khách sỉ / đại lý" (tuỳ chọn).
- Báo lỗi bằng tiếng Việt, ngay dưới từng trường.
- Nơi nhận dữ liệu form **chưa có** [CHỜ XÁC NHẬN]. Bản demo được hiện màn hình cảm ơn, kèm nút Gọi / Zalo để khách liên hệ ngay. Trong code phải có `TODO(sale): nơi nhận form` (xem RULES R2).

### 8.2. FR-02: Khuyến mãi Tết và trả góp

- Nội dung bắt buộc: "Hoá đơn **trên 20 triệu giảm 3%**, **trên 30 triệu giảm 5%**", "**Trả góp 0%**", "**Miễn phí vận chuyển và lắp đặt**".
- Mức giảm tính theo bậc, không cộng dồn:
  - tổng ≤ 20.000.000đ: 0%
  - 20.000.000đ < tổng ≤ 30.000.000đ: 3%
  - tổng > 30.000.000đ: 5%
  - "Trên" hiểu là **lớn hơn hẳn**. Đúng 20 triệu hoặc đúng 30 triệu là trường hợp biên [CHỜ XÁC NHẬN], tạm hiểu như trên.
- Thời gian áp dụng khuyến mãi [CHỜ XÁC NHẬN]. Không tự ghi ngày kết thúc, không làm đồng hồ đếm ngược tới một ngày bịa ra.
- Màu đỏ/vàng chỉ dùng cho khối này và các nhãn khuyến mãi (xem mục 9).
- Nếu làm công cụ "ước tính giảm giá" thì phải theo đúng bậc trên và ghi rõ "giá tham khảo, liên hệ để có báo giá chính xác". [ĐỀ XUẤT, không bắt buộc]

### 8.3. Chức năng KHÔNG yêu cầu (không tự làm nếu chưa được duyệt)

- Giỏ hàng / thanh toán online: phiếu chỉ nêu làm ví dụ trong tên trường, không yêu cầu.
- Đặt lịch, đăng nhập/tài khoản, đa ngôn ngữ, blog.

---

## 9. Thiết kế & phong cách [PHIẾU]

- **Tông gỗ ấm (nâu, be/kem) trên nền trắng.**
- **Điểm nhấn đỏ/vàng cho khuyến mãi.**
- **Gần gũi, nhiều ảnh sản phẩm, dễ xem trên điện thoại.**

### 9.1. Bảng màu (design tokens) [ĐỀ XUẤT, khai báo trong `app/globals.css` qua `@theme`]

| Token | Mã màu | Dùng cho |
|---|---|---|
| `--color-background` | `#FFFFFF` | Nền chính (trắng). **Không** dùng dark mode |
| `--color-foreground` | `#2B2118` | Chữ chính (nâu rất đậm, không dùng đen tuyền) |
| `--color-wood-900` | `#4A2E1C` | Tiêu đề, footer, nút chính |
| `--color-wood-700` | `#7A4B2A` | Nút chính, link, icon |
| `--color-wood-500` | `#A9714A` | Viền nhấn, hover |
| `--color-cream-200` | `#F3E9DC` | Nền section xen kẽ (be/kem) |
| `--color-cream-100` | `#FAF5EE` | Nền card |
| `--color-line` | `#EFE8DC` | Đường viền (đã có trong globals.css) |
| `--color-promo-red` | `#C8102E` | **CHỈ** khuyến mãi: badge giảm giá, khối Tết |
| `--color-promo-yellow` | `#F6B900` | **CHỈ** khuyến mãi: nhấn số %, nhãn "Trả góp 0%" |

Đạt tương phản WCAG AA (≥ 4.5:1 với chữ thường). Không dùng chữ vàng trên nền trắng.

**Quy tắc màu Tết & tương phản** [ĐÃ DUYỆT 21/12/2026]:

| Cặp màu | Được dùng cho | Ghi chú |
|---|---|---|
| Nền đỏ `promo-red` → chữ **trắng** | Mọi chữ trong khối KM Tết | 5.9:1 |
| Nền vàng `promo-yellow` → chữ **nâu đậm** `wood-900` | Chip "Trả góp 0%", nút "Gọi nhận ưu đãi" | ~8:1 |
| Chữ vàng trên nền đỏ | **Chỉ** số % cỡ lớn (≥ 24px, hoặc ≥ 18.66px đậm) | 3.3:1, chỉ đạt AA với chữ lớn |
| Chữ đỏ trên nền vàng | Chỉ chữ rất lớn | Tránh dùng |
| `wood-500` | Viền ô nhập / chip chọn (4.08:1 ≥ 3:1) | **Không** dùng làm màu chữ |

- Khối KM Tết **bật/tắt bằng dữ liệu**: `data/site.ts` → `tetPromo.enabled`. Tắt thì ẩn khối đỏ trang chủ, bậc giảm 3%/5%, chấm đỏ trên menu; nhãn menu đổi thành "Trả góp & mua sỉ". "Trả góp 0%" và "Miễn phí vận chuyển và lắp đặt" vẫn hiển thị (USP mục 7).

### 9.5. Bộ style áp dụng toàn site [ĐÃ DUYỆT 21/12/2026]

| Style | Áp dụng |
|---|---|
| Conversion-Optimized | CTA Gọi / Zalo / Đặt đóng trên mọi trang. **Không** đồng hồ đếm ngược |
| Nature Distilled | Tông gỗ ấm nâu – kem, ảnh thật. **Không** hoạ tiết vân gỗ, chấm, grain |
| Flat Design | Thẻ phẳng, viền 1px `line`, bóng rất nhẹ (chỉ thẻ trên nền kem). Không quầng sáng mờ, không 3D |
| Social Proof-Focused | 19K, "92% đề xuất (28 đánh giá)", ảnh giao hàng thật |
| Bento Box Grid | Chỉ cho gallery ảnh giao hàng (5 danh mục đổi sang bố cục 3 cột ghim khi cuộn, xem mục 12 ngày 21/12/2026). Danh mục không có sản phẩm tự ẩn, lưới tự cân. Dải USP là dải chữ phẳng chia bằng đường kẻ, không phải thẻ |
| Micro-interactions | Nhấn co 3% (`.press`), thẻ bấm được nhấc nhẹ khi hover (`.lift`, chỉ thiết bị có chuột), ảnh phóng 1.04, chip chọn kích thước / màu gỗ, xem trước ảnh tải lên trong form, kết quả ước tính nảy nhẹ khi đổi |
| Accessible & Ethical | Chữ nội dung ≥ 16px, vùng chạm ≥ 44px, focus 3px rõ (trắng trên nền tối), viền ô nhập ≥ 3:1, tôn trọng `prefers-reduced-motion` |

Tránh: 3D, Skeuomorphism, Editorial Grid, Vibrant & Block-based, Vintage Analog, Anti-Polish, Organic Biophilic.

**Chống "AI slop"** [ĐÃ DUYỆT 21/12/2026]: không eyebrow nhỏ lặp lại tiêu đề; không hàng thẻ icon-tiêu đề-mô tả giống hệt nhau (dùng danh sách, đường kẻ, chữ); không chip/badge nổi trên tiêu đề hoặc ảnh hero; không ảnh bay/chồng lớp, thẻ nổi, mảng blob trang trí; không hộp số liệu to-nhỏ thay cho nội dung; không lặp cùng một nhãn trên mọi thẻ; không khung lồng khung. Số liệu uy tín trình bày bằng chữ, đúng nguyên văn mục 7.

### 9.2. Typography [ĐỀ XUẤT]

- Font phải hỗ trợ **subset `vietnamese`**, ví dụ `Be Vietnam Pro` hoặc `Inter` qua `next/font/google` với `subsets: ["latin", "vietnamese"]`.
- Cỡ chữ thân bài trên mobile ≥ 16px.

### 9.3. Mobile-first [PHIẾU: "dễ xem trên điện thoại"]

- Thiết kế từ 360px trở lên, sau đó mới tới tablet/desktop.
- Thanh liên hệ dính đáy màn hình trên mobile: **Gọi | Zalo | Đặt đóng**. [ĐỀ XUẤT]
- Vùng chạm ≥ 44×44px. Không có cuộn ngang.

---

### 9.4. Khoảng cách & bố cục trang chủ [ĐÃ DUYỆT — brief thiết kế 21/12/2026]

| # | Section | Tiêu đề | Nội dung | Padding dọc (PC / Mobile) | Nền |
|---|---|---|---|---|---|
| 1 | Hero (vừa 1 màn hình) | 8–12 chữ | 18–24 chữ + 2 CTA + "Mua sỉ / Đại lý" | full màn hình | Trắng |
| 2 | Dải USP | — | 6 cụm, mỗi cụm 3–5 chữ | 40 / 32px | Kem `#F3E9DC` |
| 3 | 5 danh mục | 4–7 chữ | Tên danh mục + số mẫu | 96 / 60px | Trắng |
| 4 | Sản phẩm nổi bật | 4–7 chữ | Tên · Giá/Liên hệ · Trả góp | 96 / 60px | Kem nhạt `#FAF5EE` |
| 5 | KM Tết & trả góp (FR-02) | 6–9 chữ | 3% / 5% + 0% + ước tính | 88 / 56px | Đỏ `#C8102E` |
| 6 | Ảnh giao hàng (FR-03) | 5–8 chữ | Chú thích ngắn trên ảnh, bấm để phóng lớn | 96 / 60px | Trắng |
| 7 | Đánh giá Facebook | 4–7 chữ | 19K · 92% · 28 đánh giá | 72 / 48px | Kem |
| 8 | 2 cửa hàng (FR-04) | 4–7 chữ | Bản đồ + Chỉ đường + Gọi | 88 / 56px | Trắng |
| 9 | Footer | Logo TP | 25–35 chữ liên hệ + 2 cửa hàng | 56 / 44px | Nâu `#4A2E1C` |

Các mốc khoảng cách chung và quy tắc chữ / khoảng trống: xem RULES R5.8–R5.12.

## 10. Sơ đồ trang (sitemap) [ĐỀ XUẤT]

| Route | Trang | Phục vụ yêu cầu |
|---|---|---|
| `/` | Trang chủ: hero, USP, danh mục, sản phẩm nổi bật, **khối KM Tết + trả góp**, ảnh giao hàng, đánh giá FB, 2 cửa hàng, CTA | Mục 4, 6, 7, FR-02, FR-03, FR-04 |
| `/san-pham` | Danh sách sản phẩm, lọc theo danh mục | Mục 5 |
| `/san-pham/[slug]` | **Chi tiết sản phẩm** | FR-05 |
| `/dong-do-theo-yeu-cau` | Giới thiệu dịch vụ + **form đặt đóng** | Mục 5.4, FR-01 |
| `/khuyen-mai` | Chi tiết **KM Tết + trả góp 0%** + mua sỉ | FR-02, mục 5.5 |
| `/cua-hang` | **Bản đồ 2 cửa hàng** + liên hệ | FR-04 |

Header: logo, menu, nút gọi. Footer: SĐT/Zalo, Facebook, 2 cửa hàng.

---

## 11. Câu hỏi mở cần sale xác nhận

| # | Câu hỏi | Ảnh hưởng tới |
|---|---|---|
| Q1 | Hạn giao demo? ("SALE GHI HẠN") | Lịch làm |
| Q2 | Khách đã đồng ý xem demo chưa? | Ưu tiên |
| Q3 | Danh mục cụ thể đồ gỗ phòng khách / phòng ăn? | Mục 5.1 |
| Q4 | Địa chỉ, giờ mở cửa, link Maps của **cả 2** cửa hàng (link hiện có là cửa hàng nào?) | FR-04 |
| | **Đã trả lời 23/12/2026 (chủ dự án, ảnh Google Maps):** Long Xuyên 19/6A Trần Hưng Đạo, 07:30–21:00 hằng ngày; Châu Đốc 299 Hoàng Diệu, khóm Châu Long 3, 08:00–20:00 hằng ngày. Còn mở: SĐT riêng từng cửa hàng; link phiếu thuộc cửa hàng nào | |
| Q5 | Giá, kích thước, chất liệu, bảo hành từng sản phẩm | FR-05 |
| Q6 | Thời gian áp dụng KM Tết; trường hợp hoá đơn đúng 20/30 triệu | FR-02 |
| Q7 | Điều kiện trả góp 0% (kỳ hạn, đối tác, hồ sơ) | FR-02 |
| Q8 | Phạm vi miễn phí vận chuyển và lắp đặt (khu vực nào?) | Mục 7 |
| Q9 | Form gửi về đâu (Zalo, email, Google Sheet…)? | FR-01 |
| Q10 | Người liên hệ (tên) | Mục 2 |
| Q11 | Chính sách giá sỉ (điều kiện số lượng?) | Mục 5.5 |
| Q12 | Xác nhận link logo đúng (`1f-fXpAy…` hay `1ffXpAy…`) | Mục 3 |

Khi sale trả lời: cập nhật bảng này (ghi câu trả lời + ngày), cập nhật mục tương ứng, rồi cập nhật file dữ liệu trong code.

---

## 12. Nhật ký thay đổi yêu cầu

| Ngày | Người yêu cầu | Thay đổi | Mục ảnh hưởng |
|---|---|---|---|
| 21/12/2026 | Dev | Tạo tài liệu từ Phiếu DEV 109 | Toàn bộ |
| 21/12/2026 | Chủ dự án | Brief thiết kế: bảng màu, font, khoảng cách section, 6 trang, Hero vừa 1 màn hình, không rớt 1 chữ cuối dòng, không khoảng trống thừa | 9.4, RULES R5.8–R5.12 |
| 21/12/2026 | Dev | Dựng đủ 6 trang theo mục 10. Toàn bộ ảnh dùng ảnh thật trong kho, không tạo ảnh mới. Bàn học / bàn trang điểm / giường tầng (không thuộc 5 danh mục) đưa vào gallery "Mẫu tham khảo" ở trang Đóng theo yêu cầu. Link Maps trên phiếu tạm gán cho Long Xuyên (Q4) | 5.1, 8, 10 |
| 21/12/2026 | Chủ dự án | Áp dụng bộ style (9.5) và quy tắc màu Tết (9.1) cho mọi section 6 trang: bỏ texture, thẻ phẳng, bento danh mục + USP, micro-interactions, viền ô nhập ≥ 3:1, cờ `tetPromo.enabled` bật/tắt KM Tết | 9.1, 9.5, FR-01, FR-02, FR-05, RULES R5.13–R5.14 |
| 21/12/2026 | Chủ dự án | Rà soát "AI slop" toàn bộ section 6 trang: hero ảnh thật thẳng hàng (bỏ collage/badge/hộp số liệu), bỏ eyebrow, đổi thẻ icon thành danh sách/đường kẻ, Facebook ghép "92% đề xuất (28 đánh giá)" đúng nguyên văn, CTA cuối trang phẳng | 9.5, RULES R5.13 |
| 21/12/2026 | Chủ dự án | Đổi bố cục Hero theo ảnh mẫu: ảnh thật gần vuông bên trái; tam giác nâu `wood-700` phủ góc trên phải (cạnh chéo từ 8% mép trên xuống 78% mép phải); tiêu đề chữ trắng trên nền nâu, mô tả + CTA chữ nâu trên vùng trắng góc dưới phải. Mobile: khối nâu chứa tiêu đề, đáy cắt chéo, ảnh đè lên mép chéo, mô tả + CTA bên dưới. Bỏ dòng số liệu uy tín khỏi Hero (vẫn có ở dải USP và khối Facebook ngay bên dưới). Không dùng mép giấy xé hay hoạ tiết | 9.4 (Hero), RULES R5.10, R5.13 |
| 21/12/2026 | Chủ dự án | Đổi Hero sang bố cục mẫu thứ hai (thay bố cục tam giác nâu ở dòng trên): cột chữ trái nền trắng (dòng nhỏ "Nội thất gỗ bền đẹp" + tiêu đề lớn `wood-700`, mô tả, 2 CTA + "Mua sỉ / Đại lý", hàng liên hệ Gọi/Zalo từ sm trở lên); phải là khối 3 ảnh thật cắt chéo (sofa phòng khách, bàn ăn, giường) ngăn bằng khe trắng chéo, tràn mép section. Ảnh khai báo ở `data/site.ts` → `hero` | 9.4 (Hero), RULES R5.10, R5.13 |
| 21/12/2026 | Chủ dự án | Section 5 danh mục đổi từ bento sang bố cục 3 cột theo ảnh mẫu (ngoại lệ với "Editorial Grid" ở danh sách Tránh, chủ dự án yêu cầu trực tiếp): trái = tên, số mẫu, mô tả, 3 ảnh nhỏ sản phẩm thật, bộ đếm 01/05 + nút tròn; giữa = ảnh lớn; phải = danh sách danh mục + Trước/Tiếp + "Tất cả sản phẩm". Section ghim khi cuộn, mỗi ~55svh chuyển danh mục kế tiếp: chữ trượt trái → phải, ảnh trượt vào rồi phóng to; tắt hiệu ứng khi `prefers-reduced-motion`. Mobile: tiêu đề + ảnh + mô tả + Trước/Tiếp. Hero: cụm ảnh chỉnh lại đúng hình mẫu (ô phải gấp khúc "<", ô dưới không chạm đáy, khối ảnh 61%) | 9.4 (mục 3), 9.5, RULES R5.9, R5.11 |
| 21/12/2026 | Chủ dự án | Danh mục: dải 3 ảnh nhỏ thành hàng chờ các danh mục kế tiếp. Khi cuộn tới nấc tiếp: dải trượt trái → phải, ảnh ngoài cùng bên phải bay sang vị trí ảnh lớn và phóng to bằng ảnh lớn, trở thành danh mục đang chọn (cuộn lên chạy ngược). Chỉ desktop; mobile và `prefers-reduced-motion` giữ cách đổi đơn giản | 9.4 (mục 3), RULES R5.6 |
| 21/12/2026 | Chủ dự án | Khối KM Tết (FR-02) đổi sang 2 tấm vé xếp so le trên nền đỏ (`PromoTicket`): vé 1 bậc giảm 3%/5% → gọi điện; vé 2 trả góp 0% + miễn phí vận chuyển và lắp đặt → Zalo. Không dùng mã vạch giả / hoạ tiết, không cho vé bay lơ lửng (R5.13). Công cụ ước tính chỉ còn ở trang /khuyen-mai, trang chủ có nút dẫn tới | 8.2, 9.1, 9.4 (mục 5), RULES R5.13 |
| 21/12/2026 | Chủ dự án | Vé KM Tết: thêm hiệu ứng nổi bồng bềnh (nhấp nhô + nghiêng nhẹ, 2 vé lệch nhịp) và khi rê chuột / focus bàn phím thì vé dời vào giữa màn hình, phóng to nhẹ (×1.08), vé còn lại lùi xuống. Ngoại lệ với "không thẻ nổi" ở 9.5 theo yêu cầu trực tiếp; tắt hết khi `prefers-reduced-motion`. Góc vé cắt bằng CSS mask | 9.5, RULES R5.6, R5.13 |
| 21/12/2026 | Chủ dự án | Ảnh giao hàng (FR-03): đổi từ bento sang bố cục tạp chí — tiêu đề lớn bên trái, cụm 12 ảnh thật xếp so le bên phải (lưới 24×20, khe 6–8px), số thứ tự + chú thích trên ô lớn, bấm xem lightbox. Mobile: lưới 3 cột ảnh vuông. Thứ tự ảnh ở `data/site.ts` → `deliveryCollage` | 9.4 (mục 6), 9.5 (Bento), RULES R5.9, R5.11 |
| 21/12/2026 | Chủ dự án | Hero làm lại theo ảnh mẫu thứ ba: nền kem nhạt, chữ trái (dòng nhỏ chữ hoa + "Nội thất gỗ" lớn), ảnh lớn phải cạnh cung tròn + đường cung mảnh, huy hiệu "Giảm đến 5%" (chỉ khi `tetPromo.enabled`; ngoại lệ với "không badge trên ảnh hero" ở 9.5), nút Facebook/Zalo/Gọi góc dưới phải. Ảnh lớn do chủ dự án cung cấp. ⚠ Ảnh có biển SĐT 0327.686.613 khác SĐT phiếu — chờ xác nhận (TODO(sale) trong `data/site.ts`) | 9.4 (mục 1), 9.5, R2, R6 |
| 21/12/2026 | Chủ dự án | Trang /dong-do-theo-yeu-cau: banner đầu trang đổi sang kiểu sáng theo ảnh mẫu (`PageHero tone="light"`): nền kem, breadcrumb chữ hoa nhỏ + H1 nâu + mô tả + 2 nút bên trái; ảnh thật chiếm ~68% bên phải, mép trái mờ dần vào nền; dưới lg ảnh làm nền sau chữ, phủ kem mờ dần. Chiều cao giữ như banner cũ (462px mobile, 370px tablet, 432px desktop). Phần "Đặt đóng theo 4 bước" đổi sang timeline (`StepTimeline`): desktop thanh ngang, các bước so le trên/dưới; mobile timeline dọc. Mặc định không bước nào active, thanh tiến trình trống; chỉ khi rê chuột vào bước nào (mobile: chạm, chạm lại để bỏ) thì bước đó nổi bật và thanh tiến trình chạy tới bước đó, rời chuột thì trở về trống; tắt chuyển động khi `prefers-reduced-motion` | 10 (/dong-do-theo-yeu-cau), FR-01, RULES R5.6 |
| 21/12/2026 | Chủ dự án | Trang /khuyen-mai: banner đầu trang đổi từ nền đỏ sang bố cục theo ảnh mẫu (`PageHero tone="light"`): ảnh showroom thật tràn nền, mép trái mờ vào nền kem; trái là breadcrumb chữ hoa nhỏ, tiêu đề "Khuyến mãi Tết" + dòng lớn "giảm đến {tier2.percent}% hoá đơn" (cụm % tô `promo-red`, lấy từ `tetPromo`), mô tả bậc giảm, nút vàng "Gọi nhận ưu đãi" + nút viền "Chính sách mua sỉ". Giữ nguyên chiều cao cũ (498/462px mobile, 416px tablet, 492px desktop) | 10 (/khuyen-mai), FR-02, 9.1 |
| 21/12/2026 | Chủ dự án | Banner /khuyen-mai (khi `tetPromo.enabled`) làm lại theo ảnh mẫu Tết thứ hai, thay bản nền kem ở dòng trên (`PromoHero`): nền `promo-red`, breadcrumb thay chỗ dòng ngày (chưa có ngày áp dụng, Q6), H1 trắng "Khuyến mãi Tết giảm đến 5% hoá đơn" (chỉ số % màu vàng), 2 phiếu kiểu bao lì xì cho bậc 3% / 5% (thay "mã giảm giá" bằng nút Gọi nhận ưu đãi / Nhắn Zalo, không bịa mã), ghi chú "áp dụng một mức cao nhất, không cộng dồn" + link Chính sách mua sỉ; phải là ảnh showroom thật mờ vào nền đỏ + bảng hình thoi "Khuyến mãi Tết" (ngoại lệ "không badge trên ảnh hero" ở 9.5 theo yêu cầu trực tiếp). KM Tết tắt thì dùng banner sáng. Chiều cao giữ nguyên (498/462/416/492px) | 10 (/khuyen-mai), FR-02, 9.1, 9.5 |
| 21/12/2026 | Chủ dự án | Trang /san-pham làm lại theo ảnh mẫu: bỏ banner ảnh, thay bằng breadcrumb + H1 + "Hiển thị N / tổng mẫu" + chọn sắp xếp (theo danh mục / nổi bật trước / tên A→Z); cột bộ lọc trái ghim khi cuộn (nhóm thu gọn: Danh mục, Chất liệu, Màu gỗ — chọn nhiều, có số mẫu, chip 0 mẫu bị vô hiệu); lưới 3 cột thẻ ảnh vuông nền kem + nhãn "Nổi bật" + tên/giá. Trạng thái lọc trên URL (`?danh-muc=a,b&chat-lieu=&mau=&sap-xep=`, link cũ `?danh-muc=slug` vẫn chạy). Mobile: nút "Bộ lọc" mở/đóng. **Không** làm lọc khoảng giá, lọc tình trạng hàng (chưa có giá, mọi mẫu cùng tình trạng — Q5), không yêu thích / giỏ hàng (8.3) | 5, 10 (/san-pham), RULES R2, R5.9 |
| 21/12/2026 | Chủ dự án | Trang chi tiết /san-pham/[slug] (FR-05) làm lại theo ảnh mẫu: trái = ảnh lớn vuông + hàng 4 ảnh nhỏ (nhãn "Nổi bật" nếu có); phải = breadcrumb, H1, mô tả, giá + "Trả góp 0%", chọn màu gỗ / kích thước (chỉ dữ liệu thật), dòng tình trạng + miễn phí giao lắp, nút Gọi / Zalo (thay số lượng + giỏ hàng), link Đặt đóng / Xem 2 cửa hàng, bảng Danh mục / Kích thước / Chất liệu / Bảo hành. Dưới: tab dọc (Mô tả, Giao hàng & lắp đặt, Bảo hành & trả góp) và dải "Có thể anh/chị cũng thích" cuộn ngang có nút trước/sau. Không làm đánh giá sao, "số người đang xem" (không có dữ liệu thật) | FR-05, 8.3, RULES R2 |
| 21/12/2026 | Chủ dự án | /san-pham: thẻ sản phẩm theo ảnh mẫu (ảnh dọc 4:5 nền kem, tên, giá, hàng dưới = danh mục + nút nhỏ "Hỏi giá qua Zalo" thay cho sao đánh giá / giỏ hàng của mẫu). Lưới 4 cột bằng nhau từ md (mobile 2 cột); mỗi trang 12 mẫu (3 hàng × 4), phân trang `?trang=n` (nút trước/sau + số trang), đổi bộ lọc / sắp xếp về trang 1; chỉ trang cuối lấp ô trống bằng thẻ Đặt đóng. Dải mẫu liên quan ở trang chi tiết dùng chung thẻ này | 10 (/san-pham), RULES R5.9 |
| 21/12/2026 | Chủ dự án | /san-pham: bỏ nhóm lọc "Chất liệu" (cùng tham số `?chat-lieu=`). Lúc tải trang: nhóm "Danh mục" mở sẵn, nhóm "Màu gỗ" đóng (mở sẵn nếu link đang lọc theo màu); sau đó người dùng tự mở/đóng | 10 (/san-pham) |
| 21/12/2026 | Chủ dự án | Thẻ sản phẩm /san-pham (và dải mẫu liên quan): bỏ nhãn "Nổi bật", bỏ dòng "Liên hệ báo giá" (giá chỉ hiện khi có giá thật); nút Zalo đổi thành nút "Xem chi tiết" rộng hết thẻ; phần chữ dưới ảnh có đệm nhẹ hai bên; tên danh mục nằm dưới tên sản phẩm | 10 (/san-pham), FR-05 |
| 21/12/2026 | Chủ dự án | Thẻ sản phẩm: bo góc 12px cả khung thẻ (lộ ra khi hover có bóng), thêm đệm dưới nút "Xem chi tiết"; dải "Có thể anh/chị cũng thích" chừa khoảng trên/dưới để bóng và hiệu ứng nhấc thẻ không bị cắt | 10 (/san-pham), FR-05 |
| 21/12/2026 | Chủ dự án | Hero trang chủ: huy hiệu "Giảm đến 5%" nổi bồng bềnh như trên mặt nước (nhấp nhô + nghiêng nhẹ); ảnh lớn bên phải dịch nhẹ theo con trỏ chuột khi chuột ở trong Hero (tối đa ~14px, khung cung tròn giữ nguyên). Chỉ thiết bị có chuột; tắt cả hai khi `prefers-reduced-motion`. Ngoại lệ "không badge nổi" ở 9.5 theo yêu cầu trực tiếp | 9.4 (mục 1), 9.5, RULES R5.6 |
| 21/12/2026 | Chủ dự án | Hero trang chủ: chữ "Nội thất gỗ" dùng hiệu ứng gấp giấy FoldText (React Bits, bản JS-CSS chuyển sang TypeScript ở `components/ui/FoldText.tsx`): từng chữ mở ra từ mép trên lúc tải trang, gấp nhẹ khi rê chuột tới gần. Tách chữ theo grapheme để không rời dấu tiếng Việt. **Thêm dependency `gsap`** (bắt buộc cho component này, theo yêu cầu trực tiếp; ngoại lệ R5.6 "không thêm thư viện animation mới"). Tôn trọng `prefers-reduced-motion` | 9.4 (mục 1), RULES R5.6, R7.7 |
| 21/12/2026 | Chủ dự án | Hero trang chủ trên desktop: chiều cao tối đa giảm từ 1000px xuống 860px để màn hình lớn (1920×1080, 2560×1440…) không bị Hero quá cao so với các section khác. Màn hình thấp hơn vẫn giữ "vừa 1 màn hình" (`100svh − 76px`, ví dụ 1440×900 = 824px). Ngoại lệ RULES R5.10 trên màn hình cao hơn 936px | 9.4 (mục 1), RULES R5.10 |
| 21/12/2026 | Chủ dự án | /dong-do-theo-yeu-cau: tiêu đề "Một số mẫu Trường Phát đã làm" căn giữa. Thẻ "Mẫu nổi bật" trang chủ (`ProductCard`): trên mobile và tablet (< 1024px) ẩn dòng "Liên hệ báo giá · Trả góp 0%", từ 1024px trở lên vẫn hiện (khác mô tả "Tên · Giá/Liên hệ · Trả góp" ở 9.4 mục 4 trên mobile, tablet) | 10 (/dong-do-theo-yeu-cau), 9.4 (mục 4) |
| 21/12/2026 | Chủ dự án | /san-pham: bỏ dòng ghi chú "Giá từng mẫu: gọi hoặc nhắn Zalo để được báo giá." dưới cột bộ lọc (mọi kích thước màn hình) | 10 (/san-pham) |
| 23/12/2026 | Chủ dự án | Hero trang chủ làm lại theo ảnh mẫu banner cắt chéo (thay bố cục ảnh cung tròn ở dòng 21/12/2026): ảnh lớn thật chiếm 70% bên phải; khối nâu `wood-700` bên trái, mép phải cắt chéo (60% ở mép trên → 32% ở mép dưới), tam giác nâu nhỏ góc dưới phải chứa nút Facebook/Zalo/Gọi. Trong khối nâu, chữ trắng: logo + tên + tagline, tiêu đề lớn "Nội thất gỗ" (giữ FoldText), dòng ưu đãi "Giảm đến 5% dịp Tết" (số % vàng cỡ lớn, chỉ khi `tetPromo.enabled`; tắt thì "Trả góp 0%"), mô tả, nút "Xem sản phẩm" + "Đặt đóng theo yêu cầu", SĐT ở đáy (thay dòng website của mẫu). Bỏ huy hiệu tròn "Giảm đến 5%" (đã thành dòng ưu đãi), bỏ dòng nhỏ trên tiêu đề. **Không** làm mép giấy xé, chấm, mũi tên trang trí của mẫu (9.5). Mobile / tablet: khối nâu ở trên (ẩn logo, SĐT), ảnh bên dưới có mép trên cắt chéo | 9.4 (mục 1), 9.5, FR-02, RULES R5.10, R5.13 |
| 23/12/2026 | Chủ dự án | Hero banner cắt chéo: mép chéo khối nâu bên trái và cạnh chéo tam giác góc dưới phải đổi thành **mép giấy xé** (dải trắng răng cưa 5–16px giữa khối nâu và ảnh, sinh bằng `clip-path` nhiều điểm, seed cố định); mobile / tablet: mép trên ảnh cũng là mép xé. Thêm đường kẻ trắng mảnh hình chữ L ở góc trên trái và góc dưới phải (desktop). Ngoại lệ với "không mép giấy xé / hoạ tiết" (dòng 21/12/2026 và 9.5, RULES R5.13) theo yêu cầu trực tiếp; vẫn không làm chấm, mũi tên trang trí | 9.4 (mục 1), 9.5, RULES R5.13 |
| 23/12/2026 | Chủ dự án | Header trang chủ hoà vào Hero: khi còn trong phạm vi Hero, header nền `wood-700` (không viền) như Hero, logo / menu chữ trắng, chấm "Khuyến mãi Tết" vàng, nút gọi đảo thành nền trắng chữ nâu; khi đáy Hero cuộn qua đáy header thì chuyển dần (~450ms) về header trắng như cũ, cuộn ngược lên thì nâu lại. Làm bằng CSS `body:has([data-header-blend])` (không chớp trắng lúc tải) + `HeaderHeroWatch` gắn cờ `data-past-hero`; biến thể Tailwind `over-hero:`. Trang khác không đổi. Tắt chuyển động khi `prefers-reduced-motion` | 9.4 (mục 1), 10 (Header), RULES R5.6 |
| 23/12/2026 | Chủ dự án | Header trong phạm vi Hero (desktop): logo + menu dồn sang trái, ẩn nút hotline; Hero kéo lên nằm dưới header nên mép trên ảnh (và khối nâu, mép xé) trùng mép trên header. Ở đầu trang header trong suốt; cuộn xuống trong Hero thì header nâu đặc để menu không đè lên ảnh; qua Hero thì về header trắng, menu trượt về vị trí cũ (~500ms) và nút hotline hiện dần. Mép chéo trên cùng của khối nâu = max(60%, mép phải menu + ~60px) để menu luôn nằm trên nền nâu. Ở 1024–1279px ẩn nút "Đặt đóng theo yêu cầu" trong Hero (chạm mép xé; vẫn có ở menu, thanh CTA). Mobile giữ như dòng trên | 9.4 (mục 1), 10 (Header), RULES R5.6, R5.10 |
| 23/12/2026 | Chủ dự án | Section danh mục (`CategoryShowcase`) làm lại thành carousel theo ảnh mẫu (thay bố cục 3 cột ghim + ảnh bay ở các dòng 21/12/2026): tiêu đề căn giữa; dải thẻ ảnh 4:5, thẻ đang chọn ở giữa cỡ lớn trong khung 4 góc chữ L, thẻ hai bên thu nhỏ ×0.8 ló ra ở mép; thẻ bên cạnh có tên ở góc trên trái, thẻ đang chọn có tên trên dải tối ở đáy; hàng dưới: Trước / 01 / 05 / Tiếp, tên + số mẫu + mô tả danh mục đang chọn (trượt vào từ phải), nút "Xem N mẫu". Section vẫn ghim khi cuộn: mỗi nấc cuộn dải thẻ trượt từ phải sang trái và kích hoạt danh mục kế tiếp. Nền trắng giữ theo 9.4 (không dùng nền tối của mẫu). Tắt chuyển động khi `prefers-reduced-motion` | 9.4 (mục 3), 9.5, RULES R5.6 |
| 23/12/2026 | Chủ dự án | Khối KM Tết (FR-02, `PromoBlock`): thêm ảnh nền lụa đỏ + cành hoa mai vàng do chủ dự án cung cấp (`public/images/banners/nen-khuyen-mai-tet.webp`, gốc ở `public/images/library/nen-khuyen-mai-tet.png`, khai báo `banners.tetBackground`), phủ lớp đỏ đậm mờ dần phía trên để tiêu đề trắng đủ tương phản; `promo-red` giữ làm màu nền dự phòng. Ngoại lệ "không hoạ tiết trang trí" ở 9.5 / RULES R5.13 theo yêu cầu trực tiếp | FR-02, 9.1, 9.5, RULES R5.13, R6 |
| 23/12/2026 | Chủ dự án | Ảnh giao hàng (FR-03, `CollageGallery`): cụm 12 ảnh đổi từ xếp bậc thang (hở góc dưới trái, góc trên trái / phải) sang 4 cột ảnh kiểu masonry trong lưới 24×20 — mỗi cột cao đủ khung nên không còn khoảng trống thừa, ranh giới ô lệch nhau giữa các cột để giữ cảm giác so le; ô dọc cho ảnh dọc, ô ngang cho ảnh ngang. Chỉ đổi thứ tự ảnh trong `deliveryCollage`, không thêm ảnh. Mobile giữ lưới 3 cột | 9.4 (mục 6), RULES R5.9 |
| 23/12/2026 | Chủ dự án | Ảnh giao hàng (FR-03) làm lại theo ảnh mẫu scrapbook (thay bố cục 4 cột masonry ở dòng trên): từ lg, khung 1000:620, 11 ảnh thật nhiều cỡ đặt tuyệt đối theo toạ độ đo từ mẫu, trải hết bề ngang (bỏ cột chữ riêng bên trái); tiêu đề "Ảnh thật khi / Giao hàng & lắp đặt" nằm trong khoảng trống phía trên giữa, đoạn mô tả ở góc trên trái (căn phải), 3 chú thích nhỏ lấy từ caption thật đặt sát ngoài ảnh (không phủ chữ lên ảnh); cỡ chữ theo bề ngang khung (container query). Ảnh thứ 12 chỉ ở lưới nhỏ và lightbox (lightbox duyệt đủ 12). Dưới lg: tiêu đề + mô tả phía trên, lưới 3 cột (sm 4 cột) khít. Giữ ảnh màu (không đổi đen trắng như mẫu) | 9.4 (mục 6), 9.5, FR-03, RULES R5.9, R5.13 |
| 23/12/2026 | Chủ dự án | Hero banner cắt chéo (desktop): cạnh chéo của tam giác nâu góc dưới phải đổi thành **song song** với mép chéo trái của khối nâu (cùng độ dốc, theo `--tear-top`); tam giác bắt đầu ở mép phải tại 25% chiều cao, chạy xuống mép dưới, đủ chỗ cho nút Facebook/Zalo/Gọi | 9.4 (mục 1) |
| 23/12/2026 | Chủ dự án | /dong-do-theo-yeu-cau: banner đầu trang làm lại theo ảnh mẫu thứ hai (`CraftHero`, thay `PageHero tone="light"`): desktop ảnh thật nửa trái, mép phải cắt chéo có viền trắng, dải be xéo cắt góc trên trái ảnh; con dấu tròn răng cưa nâu "Bảo hành đến 5 năm" trên mép chéo (USP thật, không dùng % giảm giá của mẫu); nền kem có dải be bo tròn chạy xéo song song mép ảnh; nửa phải chữ căn giữa: breadcrumb chữ hoa, H1 chữ hoa, mô tả, 2 nút, hàng nút tròn Facebook / Zalo / Gọi. Dưới lg giữ ảnh nền phủ kem. Chiều cao giữ nguyên (462px mobile, 370px tablet, 432px desktop). Ngoại lệ 9.5 / RULES R5.13 (dải trang trí, con dấu trên ảnh hero) theo yêu cầu trực tiếp | 10 (/dong-do-theo-yeu-cau), FR-01, 9.5, RULES R5.13 |
| 23/12/2026 | Chủ dự án | /dong-do-theo-yeu-cau: banner `CraftHero` đổi sang ảnh mẫu thứ ba (bố cục lật so với dòng trên): cụm chữ căn trái bên trái (breadcrumb chữ hoa, H1 chữ hoa, mô tả, 2 nút, hàng nút tròn Facebook / Zalo / Gọi từ xl); ảnh thật bên phải, mép trái cắt chéo (60% mép trên → 44% mép dưới) có viền trắng; con dấu "Bảo hành đến 5 năm" trên mép chéo phía dưới (từ xl); dải be xéo sau cụm chữ. Dưới lg giữ ảnh nền phủ kem. Chiều cao giữ nguyên (462 / 370 / 432px) | 10 (/dong-do-theo-yeu-cau), 9.5, RULES R5.13 |
| 23/12/2026 | Chủ dự án | Banner /khuyen-mai khi `tetPromo.enabled` (`PromoHero`) làm lại theo ảnh mẫu Tết thứ ba (thay bản nền đỏ + 2 phiếu lì xì + bảng hình thoi): nền kem, tấm nền kem nhạt bo góc, dải mây đỏ uốn lượn ở đáy; trái là bao lì xì đỏ nghiêng ghi "Giảm đến 5%" (số % vàng cỡ lớn); giữa căn giữa: breadcrumb, H1 chữ hoa đỏ "Khuyến mãi Tết" + dòng chữ viết tay "giảm đến 5% hoá đơn" (font Dancing Script qua `next/font`, có subset vietnamese), viên đỏ ghi bậc giảm 3% / 5% (thay dòng ngày của mẫu, chưa có ngày áp dụng — Q6), nút Gọi nhận ưu đãi + Zalo; phải là cụm 3 ảnh sản phẩm thật (giường, tủ, sofa) xếp so le trên dải mây. Không làm pháo hoa, đồng xu, kim tuyến, linh vật của mẫu. Ngoại lệ 9.5 / RULES R5.13 (ảnh chồng lớp, bao lì xì trang trí) theo yêu cầu trực tiếp. Chiều cao giữ nguyên (498 / 462 / 416 / 492px) | 10 (/khuyen-mai), FR-02, 9.1, 9.2, 9.5, RULES R5.13 |
| 23/12/2026 | Chủ dự án | /san-pham: thêm banner đầu trang theo ảnh mẫu (`CatalogHero`, thay hàng breadcrumb trên cùng): ảnh showroom thật tràn hết banner, phủ nâu đậm; chữ trắng căn giữa: breadcrumb chữ hoa nhỏ, H1 chữ hoa "Sản phẩm đồ gỗ", mô tả, nút trắng "Xem các mẫu" cuộn xuống danh sách. Chiều cao bằng banner /dong-do-theo-yeu-cau (462 / 370 / 432px). Tiêu đề hàng trên danh sách đổi thành h2 "Tất cả mẫu đồ gỗ" (một h1 mỗi trang, R9.3) | 10 (/san-pham), RULES R9.3 |
| 23/12/2026 | Chủ dự án | /san-pham: bỏ nút "Xem các mẫu" trong banner `CatalogHero` (banner chỉ còn breadcrumb, H1, mô tả). CTA bán hàng của trang vẫn có ở header, thanh CTA dính đáy mobile và dải CTA cuối trang (R5.7) | 10 (/san-pham) |
| 23/12/2026 | Chủ dự án | /cua-hang: banner đầu trang làm lại theo ảnh mẫu (`StoreHero`, thay `PageHero` ảnh phủ nâu): nền lưới 2×2 ảnh thật (mặt tiền, showroom, khu trưng bày, xe hàng trước cửa hàng); giữa là vòng tròn trắng lớn có vòng chấm bao ngoài, chứa breadcrumb, H1 "2 cửa hàng" chữ mảnh cỡ lớn + dòng "tại Long Xuyên & Châu Đốc", mô tả, nút Gọi / Zalo; từ lg có 3 ảnh sản phẩm thật nhỏ viền trắng sát mép vòng tròn (thay đồ tách nền của mẫu, kho không có ảnh tách nền); đáy là dải sóng trắng. Không làm dải sọc xéo của mẫu. Ngoại lệ 9.5 / RULES R5.13 theo yêu cầu trực tiếp. Chiều cao giữ nguyên (462 / 370 / 432px) | 10 (/cua-hang), FR-04, 9.5, RULES R5.13 |
| 23/12/2026 | Chủ dự án | Banner /khuyen-mai (`PromoHero`): thêm hoạ tiết Tết sát ảnh mẫu (`TetDecor`, SVG thuần, chỉ token màu): pháo hoa nét mảnh, đồng xu vàng lỗ vuông, nén vàng, bao lì xì bay, kim tuyến, sao lấp lánh, đèn lồng; mây đỏ 3 lớp ghép vòm tròn thay dải sóng; nắp bao lì xì lớn mép lượn sóng; tiêu đề viền trắng + bóng đỏ đậm; viên bậc giảm viền trắng, nền chuyển đỏ → đỏ đậm. Đồng xu / nén / lì xì nhấp nhô, sao lấp lánh (tắt khi `prefers-reduced-motion`). Mobile chỉ giữ ít hoạ tiết ở góc. Không vẽ linh vật rồng. Bỏ "không làm pháo hoa, đồng xu, kim tuyến" ở dòng trên. Ngoại lệ 9.5 / RULES R5.13 theo yêu cầu trực tiếp | 10 (/khuyen-mai), FR-02, 9.5, RULES R5.6, R5.13 |
| 23/12/2026 | Chủ dự án | /dong-do-theo-yeu-cau: con dấu "Bảo hành đến 5 năm" trên banner `CraftHero` nổi bồng bềnh như trên mặt nước (dùng lại hiệu ứng `.badge-bob` của Hero trang chủ: nhấp nhô + nghiêng nhẹ). Tắt khi `prefers-reduced-motion` | 10 (/dong-do-theo-yeu-cau), 9.5, RULES R5.6 |
| 23/12/2026 | Chủ dự án | Banner /khuyen-mai (`PromoHero`): bao lì xì lớn bên trái và 3 ảnh sản phẩm bên phải nổi bồng bềnh như trên mặt nước (`.badge-bob`: nhấp nhô + nghiêng nhẹ; 3 ảnh lệch nhịp). Tắt khi `prefers-reduced-motion` | 10 (/khuyen-mai), 9.5, RULES R5.6 |
| 23/12/2026 | Chủ dự án | Banner /cua-hang (`StoreHero`): 3 ảnh sản phẩm nhỏ quanh vòng tròn nổi bồng bềnh như trên mặt nước (`.badge-bob`, mỗi ảnh lệch nhịp). Tắt khi `prefers-reduced-motion` | 10 (/cua-hang), 9.5, RULES R5.6 |
| 23/12/2026 | Chủ dự án | Q4: cập nhật địa chỉ và giờ mở cửa 2 cửa hàng theo ảnh Google Maps — Long Xuyên: 19/6A Trần Hưng Đạo, Long Xuyên, An Giang, 07:30–21:00 cả tuần; Châu Đốc: 299 Hoàng Diệu, khóm Châu Long 3, Châu Đốc, An Giang, 08:00–20:00 cả tuần. Nút "Chỉ đường" và bản đồ nhúng đổi sang tìm theo địa chỉ (bỏ link Maps phiếu vì chưa rõ của cửa hàng nào). Hiển thị ở trang /cua-hang, khối cửa hàng trang chủ và footer (cùng dữ liệu `data/site.ts` → `stores`) | 2.1, 11 (Q4), FR-04 |
