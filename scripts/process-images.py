"""Chuẩn hoá ảnh từ public/images/library -> public/images/<nhóm>/ (RULES R6).
Usage (từ thư mục gốc dự án): python scripts/process-images.py .
Ảnh gốc: public/images/library (ảnh thật từ Drive). Thêm ảnh mới → khai báo vào bảng bên dưới rồi chạy lại.
"""
import os, sys
from PIL import Image, ImageDraw, ImageOps

ROOT = sys.argv[1]
LIB = os.path.join(ROOT, "public", "images", "library")
OUT = os.path.join(ROOT, "public", "images")
files = {f.split("_")[0]: f for f in os.listdir(LIB) if f.endswith(".jpg")}

def load(i):
    im = Image.open(os.path.join(LIB, files[str(i)]))
    return ImageOps.exif_transpose(im).convert("RGB")

def save(im, rel, max_side=1600, q=80):
    path = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im = im.copy()
    im.thumbnail((max_side, max_side), Image.LANCZOS)
    im.save(path, "WEBP", quality=q, method=6)
    print(f"{rel} {im.size[0]}x{im.size[1]}")

def crop(im, box):
    """box = (left, top, right, bottom) theo tỉ lệ 0..1"""
    if not box:
        return im
    w, h = im.size
    l, t, r, b = box
    return im.crop((int(l * w), int(t * h), int(r * w), int(b * h)))

CROPS = {
    126: (0.0, 0.08, 0.79, 1.0),   # bỏ người đứng mép phải (brief)
    5:   (0.0, 0.24, 0.94, 1.0),   # bỏ bớt đồ đạc nền phía sau (brief)
    21:  (0.0, 0.05, 1.0, 1.0),
}

def job(i, rel, max_side=1600):
    save(crop(load(i), CROPS.get(i)), rel, max_side)

# ---- Sản phẩm: products/<slug>/<nn>.webp
PRODUCTS = {
    "giuong-go-hoc-keo": [114, 111],
    "giuong-hien-dai-dau-soc-trang": [125],
    "giuong-go-dat-nan": [120, 105, 108],
    "giuong-go-mau-sang-hoc-keo": [64],
    "giuong-go-mau-sang": [89, 8],
    "giuong-bet-hien-dai": [70],
    "combo-giuong-hoc-keo-tu-4-canh": [111, 61],
    "combo-giuong-mau-sang-tu-quan-ao": [64, 62],
    "tu-quan-ao-4-canh": [61, 77],
    "tu-quan-ao-3-canh": [62],
    "tu-quan-ao-2-canh": [63],
    "tu-quan-ao-co-lon": [82],
    "bo-salon-go-tay-cham": [9, 7, 121],
    "sofa-go-goc-chu-l": [18, 28],
    "sofa-go-boc-nem": [88],
    "ghe-sofa-giuong-go": [71, 74],
    "ban-tho-go-cham": [127, 93, 26],
    "tu-tho-go-cham": [104, 20, 10],
    "bo-ban-ghe-go-cham-hoa": [81, 79, 80],
    "ban-an-go-mat-kinh": [126],
    "bo-ban-an-mat-kinh": [106, 103, 11],
    "ban-an-tron-mat-kinh": [83],
}
for slug, ids in PRODUCTS.items():
    for n, i in enumerate(ids, 1):
        job(i, f"products/{slug}/{n:02d}.webp")

# ---- Ảnh giao hàng thực tế (FR-03)
DELIVERY = {
    "xe-giao-hang-truoc-cua-hang": 22,
    "chuan-bi-hang-di-giao": 25,
    "giuong-go-lap-tai-nha-khach": 21,
    "ban-an-mat-kinh-tai-nha-khach": 126,
    "xe-tai-nho-giao-hang": 23,
    "giuong-go-lap-hoan-thien": 116,
    "boc-hang-len-xe": 100,
    "giao-ban-tho-bang-xe-may": 24,
    "ban-hoc-go-giao-tan-noi": 5,
    "xe-giao-hang-tren-duong": 115,
    "hang-xuat-tu-cua-hang": 3,
    "giuong-go-trong-phong-ngu-khach": 110,
}
for name, i in DELIVERY.items():
    job(i, f"delivery/{name}.webp")

# ---- Mẫu đã đóng theo yêu cầu
CUSTOM = {
    "ban-hoc-kem-ke-sach": 94,
    "ban-lam-viec-nhieu-mau": 35,
    "ban-hoc-co-gia-sach": 50,
    "ban-trang-diem-nhieu-kieu-guong": 34,
    "giuong-tang-cho-be": 48,
    "ke-go-nhieu-tang": 19,
    "tu-ke-tivi-go-cham": 53,
    "tu-go-cua-la-sach": 58,
}
for name, i in CUSTOM.items():
    job(i, f"custom/{name}.webp")

# ---- Banner / ảnh nền
job(81, "banners/showroom.webp", 2000)
job(25, "banners/mat-tien-cua-hang.webp", 2000)
job(47, "banners/trung-bay-do-tho.webp", 2000)
job(22, "stores/xe-giao-hang-cua-hang.webp", 1600)

# ---- Hero
job(114, "hero/giuong-go-hoc-keo.webp", 1800)
job(125, "hero/giuong-hien-dai.webp", 1200)
job(126, "hero/ban-an-mat-kinh.webp", 1200)

# ---- Logo: cắt tròn, nền trong suốt
logo = Image.open(os.path.join(OUT, "main-logo.jpg")).convert("RGB")
w, h = logo.size
s = min(w, h)
logo = logo.crop(((w - s) // 2, (h - s) // 2, (w - s) // 2 + s, (h - s) // 2 + s))
SS = 4
mask = Image.new("L", (s * SS, s * SS), 0)
inset = int(s * 0.004) * SS
ImageDraw.Draw(mask).ellipse((inset, inset, s * SS - inset, s * SS - inset), fill=255)
mask = mask.resize((s, s), Image.LANCZOS)
logo.putalpha(mask)
os.makedirs(os.path.join(OUT, "logo"), exist_ok=True)
for size, rel in [(512, "logo/logo-tp.png")]:
    im = logo.resize((size, size), Image.LANCZOS)
    im.save(os.path.join(OUT, rel), optimize=True)
    print(rel, size)
icon = logo.resize((256, 256), Image.LANCZOS)
icon.save(os.path.join(ROOT, "app", "icon.png"), optimize=True)
apple = Image.new("RGB", (180, 180), (255, 255, 255))
a = logo.resize((168, 168), Image.LANCZOS)
apple.paste(a, (6, 6), a)
apple.save(os.path.join(ROOT, "app", "apple-icon.png"), optimize=True)
print("app/icon.png, app/apple-icon.png")

# ---- Sinh data/product-image-sizes.ts (kích thước thật cho next/image)
PR = os.path.join(OUT, "products")
lines = ["// Tự sinh bởi scripts/process-images.py — kích thước thật của ảnh (không sửa tay).",
         "export const productImageSizes: Record<string, [number, number]> = {"]
for slug in sorted(os.listdir(PR)):
    for f in sorted(os.listdir(os.path.join(PR, slug))):
        w, h = Image.open(os.path.join(PR, slug, f)).size
        lines.append(f'  "/images/products/{slug}/{f}": [{w}, {h}],')
lines.append("};")
open(os.path.join(ROOT, "data", "product-image-sizes.ts"), "w", encoding="utf-8").write("\n".join(lines) + "\n")
print("data/product-image-sizes.ts")
