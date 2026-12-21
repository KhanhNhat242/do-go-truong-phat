"use client";

// FR-01 — Form đặt đóng theo yêu cầu (REQUIREMENTS 8.1, RULES R8)
// TODO(sale): Q9 — form gửi về đâu (Zalo, email, Google Sheet...). Hiện CHƯA gửi dữ liệu đi đâu.
import { Button, Checkbox, Form, Image, Input, Select, Upload } from "antd";
import type { UploadFile } from "antd";
import { useState } from "react";
import { categories } from "@/data/products";
import { site } from "@/data/site";
import { isVietnamPhone } from "@/lib/format";
import { CheckIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { buttonClass } from "@/components/ui/Button";
import { noOrphan } from "@/lib/text";

type Values = {
  name: string;
  phone: string;
  productType: string;
  size?: string;
  material?: string;
  budget?: string;
  area?: string;
  note?: string;
  photos?: UploadFile[];
  wholesale?: boolean;
};

const productOptions = [
  ...categories.map((c) => ({ value: c.slug, label: c.name })),
  { value: "khac", label: "Khác (bàn học, kệ, tủ bếp...)" },
];

export function CustomOrderForm() {
  const [form] = Form.useForm<Values>();
  const [done, setDone] = useState<Values | null>(null);
  // Micro-interaction: bấm ảnh mẫu vừa chọn để xem lớn (ảnh chỉ nằm trên máy khách, chưa gửi đi đâu)
  const [preview, setPreview] = useState<string | null>(null);

  if (done) {
    return (
      <div className="flex flex-col items-center px-2 py-6 text-center sm:py-10" role="status">
        <span className="inline-flex size-16 items-center justify-center rounded-full bg-cream-200 text-wood-900">
          <CheckIcon className="size-8" />
        </span>
        <h3 className="mt-5 text-2xl font-bold text-wood-900">Cảm ơn anh/chị {done.name}!</h3>
        <p className="mt-3 max-w-md text-muted">
          {noOrphan("Để Trường Phát tư vấn và báo giá, anh/chị vui lòng gọi hoặc nhắn Zalo cho cửa hàng kèm thông tin vừa điền.")}
        </p>
        <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href={site.phone.tel} className={buttonClass("primary", "lg")}>
            <PhoneIcon className="size-5" /> Gọi {site.phone.display}
          </a>
          <a href={site.zalo} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "lg")}>
            <ZaloIcon className="size-6" /> Nhắn Zalo
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            form.resetFields();
            setDone(null);
          }}
          className="press mt-5 min-h-11 text-base font-semibold text-wood-700 underline underline-offset-4"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <Form<Values>
      form={form}
      layout="vertical"
      requiredMark={(label, { required }) => (
        <>
          {label}
          {required && <span className="ml-1 text-promo-red">*</span>}
        </>
      )}
      onFinish={(values) => setDone(values)}
      scrollToFirstError={{ behavior: "smooth", block: "center" }}
      className="custom-order-form"
    >
      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item name="name" label="Họ và tên" rules={[{ required: true, whitespace: true, message: "Vui lòng nhập họ tên." }]}>
          <Input placeholder="Ví dụ: Nguyễn Văn A" autoComplete="name" />
        </Form.Item>
        <Form.Item
          name="phone"
          label="Số điện thoại / Zalo"
          rules={[
            { required: true, message: "Vui lòng nhập số điện thoại." },
            {
              validator: (_, v: string | undefined) =>
                !v || isVietnamPhone(v)
                  ? Promise.resolve()
                  : Promise.reject(new Error("Số điện thoại cần đủ 10 số và bắt đầu bằng số 0.")),
            },
          ]}
        >
          <Input placeholder="Ví dụ: 0931 268 543" inputMode="tel" autoComplete="tel" />
        </Form.Item>
      </div>

      <Form.Item name="productType" label="Sản phẩm muốn đóng" rules={[{ required: true, message: "Vui lòng chọn loại sản phẩm." }]}>
        <Select placeholder="Chọn loại sản phẩm" options={productOptions} />
      </Form.Item>

      <div className="grid gap-x-5 sm:grid-cols-2">
        <Form.Item name="size" label="Kích thước mong muốn">
          <Input placeholder="Ví dụ: ngang 1m8, dài 2m" />
        </Form.Item>
        <Form.Item name="material" label="Màu gỗ / chất liệu mong muốn">
          <Input placeholder="Ví dụ: màu nâu đỏ, gỗ tự nhiên" />
        </Form.Item>
        <Form.Item name="budget" label="Ngân sách dự kiến">
          <Input placeholder="Ví dụ: khoảng 15 triệu" />
        </Form.Item>
        <Form.Item name="area" label="Khu vực giao hàng">
          <Input placeholder="Ví dụ: Long Xuyên, Châu Đốc..." />
        </Form.Item>
      </div>

      <Form.Item name="note" label="Ghi chú thêm">
        <Input.TextArea rows={3} placeholder="Mô tả mẫu anh/chị muốn, số ngăn kéo, số cánh tủ..." />
      </Form.Item>

      <Form.Item
        name="photos"
        label="Ảnh mẫu tham khảo"
        valuePropName="fileList"
        getValueFromEvent={(e: { fileList: UploadFile[] }) => e?.fileList}
        extra="Tối đa 3 ảnh. Bấm vào ảnh để xem lớn. Không bắt buộc."
      >
        <Upload
          listType="picture-card"
          accept="image/*"
          maxCount={3}
          beforeUpload={() => false}
          onPreview={(file) => {
            const src = file.url ?? file.thumbUrl ?? (file.originFileObj ? URL.createObjectURL(file.originFileObj) : null);
            if (src) setPreview(src);
          }}
        >
          <span className="flex flex-col items-center gap-1 text-[15px] font-semibold text-wood-900">
            <span aria-hidden className="text-2xl leading-none">+</span>
            Thêm ảnh
          </span>
        </Upload>
      </Form.Item>
      {preview && (
        <Image
          alt="Ảnh mẫu tham khảo anh/chị vừa chọn"
          src={preview}
          className="hidden"
          rootClassName="hidden"
          preview={{ open: true, src: preview, onOpenChange: (open) => !open && setPreview(null) }}
        />
      )}

      <Form.Item name="wholesale" valuePropName="checked" className="!mb-6">
        <Checkbox>
          <span className="font-semibold text-wood-900">Tôi là khách sỉ / đại lý</span>
        </Checkbox>
      </Form.Item>

      <Button type="primary" htmlType="submit" size="large" block className="press !h-13 !rounded-full !bg-wood-900 !text-base hover:!bg-wood-700">
        Gửi yêu cầu đặt đóng
      </Button>
      <p className="mt-3 text-center text-[14px] text-muted">
        Hoặc gọi ngay <a href={site.phone.tel} className="font-semibold text-wood-900">{site.phone.display}</a> để được tư vấn trực tiếp.
      </p>
    </Form>
  );
}
