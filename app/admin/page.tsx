"use client";

import { ProductImageUploader } from "@/components/ProductImageUploader";
import React, { useEffect, useState } from "react";

interface SpecRow {
  label: string;
  value: string;
}

interface Product {
  id?: number;
  slug: string;
  part_number: string;
  category_id: string;
  sub_category_id: string;
  brand_origin: string;
  brand: string;
  name_vi: string;
  name_en: string;
  highlight_vi: string;
  highlight_en: string;
  specs: SpecRow[];
  image_url: string;
  datasheet_url: string;
  stock_status: string;
  is_featured: boolean;
  images: string[];
}

const EMPTY_PRODUCT: Product = {
  slug: "",
  part_number: "",
  category_id: "cat-07",
  sub_category_id: "cat-07-sub-1",
  brand_origin: "china",
  brand: "QINGMAI",
  name_vi: "",
  name_en: "",
  highlight_vi: "",
  highlight_en: "",
  specs: [{ label: "Dải đo", value: "" }],
  image_url: "",
  datasheet_url: "",
  stock_status: "Sẵn hàng / Đặt hàng theo BOM",
  is_featured: false,
  images: [],
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Product | null>(null);
  const [saving, setSaving] = useState(false);

  const loadProducts = async () => {
    setLoading(true);
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data.products || []);
    setLoading(false);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    const isNew = !editing.id;
    const url = isNew ? "/api/products" : `/api/products/${editing.id}`;
    const method = isNew ? "POST" : "PUT";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editing),
    });

    if (res.ok) {
      setEditing(null);
      await loadProducts();
    } else {
      const err = await res.json();
      alert("Lỗi khi lưu: " + (err.error || "Không rõ nguyên nhân"));
    }
    setSaving(false);
  };

  const handleDelete = async (id?: number) => {
    if (!id || !confirm("Bạn chắc chắn muốn xóa sản phẩm này?")) return;
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    await loadProducts();
  };

  const updateSpec = (index: number, field: "label" | "value", val: string) => {
    if (!editing) return;
    const next = [...(editing.specs || [])];
    next[index] = { ...next[index], [field]: val };
    setEditing({ ...editing, specs: next });
  };

  const removeSpec = (index: number) => {
    if (!editing) return;
    const next = (editing.specs || []).filter((_, i) => i !== index);
    setEditing({ ...editing, specs: next });
  };

  const filtered = products.filter(
    (p) =>
      p.name_vi?.toLowerCase().includes(search.toLowerCase()) ||
      p.part_number?.toLowerCase().includes(search.toLowerCase()) ||
      p.brand?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              Quản Lý Sản Phẩm VZA.COM.VN (Admin)
            </h1>
            <p className="text-xs text-slate-500">
              Kết nối trực tiếp Neon PostgreSQL • Tổng số: {products.length} sản phẩm
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Tìm theo mã SKU, tên, hãng..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3.5 py-2 text-sm border border-slate-300 rounded-xl w-64"
            />
            <button
              onClick={() => setEditing({ ...EMPTY_PRODUCT })}
              className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold rounded-xl"
            >
              + Thêm sản phẩm
            </button>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-700">
              <tr>
                <th className="p-3">Ảnh</th>
                <th className="p-3">Mã SKU</th>
                <th className="p-3">Hãng</th>
                <th className="p-3">Tên sản phẩm (VI)</th>
                <th className="p-3">Slug URL</th>
                <th className="p-3 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-400">
                    Đang tải dữ liệu từ Neon...
                  </td>
                </tr>
              ) : (
                filtered.map((p) => {
                  const thumb =
                    (Array.isArray(p.images) && p.images[0]) || p.image_url;
                  const imgCount = Array.isArray(p.images)
                    ? p.images.length
                    : p.image_url
                    ? 1
                    : 0;

                  return (
                    <tr
                      key={p.id}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-3">
                        <div className="relative w-12 h-12">
                          {thumb ? (
                            <img
                              src={thumb}
                              alt={p.part_number}
                              className="w-12 h-12 object-contain rounded border border-slate-200 bg-white"
                            />
                          ) : (
                            <div className="w-12 h-12 rounded bg-slate-100 border border-dashed border-slate-300 flex items-center justify-center text-[10px] text-slate-400">
                              Chưa có
                            </div>
                          )}
                          {imgCount > 1 && (
                            <span className="absolute -top-1.5 -right-1.5 bg-sky-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                              {imgCount}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3 font-mono font-bold text-sky-700">
                        {p.part_number}
                      </td>
                      <td className="p-3 font-semibold">{p.brand}</td>
                      <td className="p-3 font-medium text-slate-900">
                        {p.name_vi}
                      </td>
                      <td className="p-3 text-xs text-slate-500">
                        <a
                          href={`/san-pham/${p.slug}`}
                          target="_blank"
                          className="hover:underline text-sky-600"
                        >
                          /san-pham/{p.slug}
                        </a>
                      </td>
                      <td className="p-3 text-right space-x-2 whitespace-nowrap">
                        <button
                          onClick={() =>
                            setEditing({
                              ...p,
                              images: Array.isArray(p.images)
                                ? p.images
                                : p.image_url
                                ? [p.image_url]
                                : [],
                            })
                          }
                          className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-sky-600"
                        >
                          Sửa
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-600 text-xs font-semibold hover:bg-rose-100"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Form Thêm / Sửa */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="bg-white rounded-2xl max-w-2xl w-full p-6 space-y-4 shadow-2xl my-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b pb-3">
              <h2 className="text-lg font-bold">
                {editing.id
                  ? `Chỉnh sửa: ${editing.part_number}`
                  : "Thêm sản phẩm mới"}
              </h2>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕
              </button>
            </div>

            <div className="grid sm:grid-cols-2 gap-3 text-sm">
              <div>
                <label className="font-semibold text-xs text-slate-600">
                  Mã SKU / Part Number *
                </label>
                <input
                  required
                  value={editing.part_number}
                  onChange={(e) =>
                    setEditing({ ...editing, part_number: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl"
                />
              </div>
              <div>
                <label className="font-semibold text-xs text-slate-600">
                  Thương hiệu *
                </label>
                <input
                  required
                  value={editing.brand}
                  onChange={(e) =>
                    setEditing({ ...editing, brand: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-xs text-slate-600">
                  Tên sản phẩm (Tiếng Việt) *
                </label>
                <input
                  required
                  value={editing.name_vi}
                  onChange={(e) =>
                    setEditing({ ...editing, name_vi: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-xs text-slate-600">
                  Slug URL (không dấu, cách nhau dấu gạch ngang) *
                </label>
                <input
                  required
                  value={editing.slug}
                  onChange={(e) =>
                    setEditing({ ...editing, slug: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl font-mono text-xs"
                />
              </div>

              {/* Bộ quản lý tối đa 8 ảnh - Ctrl+V, tự xóa nền, chuẩn 510x510px, tự đẩy R2 */}
              <div className="sm:col-span-2 pt-1">
                <ProductImageUploader
                  sku={editing.part_number}
                  images={
                    Array.isArray(editing.images)
                      ? editing.images
                      : editing.image_url
                      ? [editing.image_url]
                      : []
                  }
                  onChange={(nextImages) =>
                    setEditing({
                      ...editing,
                      images: nextImages,
                      image_url: nextImages[0] || "",
                    })
                  }
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-semibold text-xs text-slate-600">
                  Link file PDF Catalog (Datasheet)
                </label>
                <input
                  value={editing.datasheet_url || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, datasheet_url: e.target.value })
                  }
                  placeholder="https://..."
                  className="w-full mt-1 px-3 py-2 border rounded-xl text-xs"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="font-semibold text-xs text-slate-600">
                  Mô tả nổi bật (Tiếng Việt)
                </label>
                <textarea
                  rows={2}
                  value={editing.highlight_vi || ""}
                  onChange={(e) =>
                    setEditing({ ...editing, highlight_vi: e.target.value })
                  }
                  className="w-full mt-1 px-3 py-2 border rounded-xl text-xs"
                />
              </div>
            </div>

            <div className="space-y-2 border-t pt-3">
              <div className="flex items-center justify-between">
                <label className="font-semibold text-xs text-slate-700">
                  Bảng thông số kỹ thuật
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      specs: [...(editing.specs || []), { label: "", value: "" }],
                    })
                  }
                  className="text-xs font-bold text-sky-600 hover:underline"
                >
                  + Thêm dòng thông số
                </button>
              </div>
              {(editing.specs || []).map((row, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input
                    placeholder="Tên thông số (VD: Dải đo)"
                    value={row.label}
                    onChange={(e) => updateSpec(i, "label", e.target.value)}
                    className="w-2/5 px-2.5 py-1.5 border rounded-lg text-xs"
                  />
                  <input
                    placeholder="Giá trị (VD: -40~80°C)"
                    value={row.value}
                    onChange={(e) => updateSpec(i, "value", e.target.value)}
                    className="flex-1 px-2.5 py-1.5 border rounded-lg text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => removeSpec(i)}
                    className="text-xs text-rose-500 hover:text-rose-700 px-1.5 font-bold"
                    title="Xóa dòng"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-2 border-t pt-4">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold"
              >
                {saving ? "Đang lưu..." : "Lưu thay đổi"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}