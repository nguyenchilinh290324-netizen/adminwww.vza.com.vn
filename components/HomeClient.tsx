"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  PhoneCall,
  ArrowUpRight,
  BadgeCheck,
  Truck,
  Headphones,
  Thermometer,
  Wind,
  Wrench,
  Layers,
} from "lucide-react";

export interface HomeProduct {
  id: number;
  slug: string;
  part_number: string;
  brand: string;
  name_vi: string;
  name_en: string;
  highlight_vi: string;
  image_url: string;
  images: string[];
  stock_status: string;
  is_featured: boolean;
}

const BRAND_TABS = [
  {
    id: "QINGMAI",
    label: "QINGMAI",
    desc: "Đồng hồ nhiệt ẩm công nghiệp & màn hình LED RS485",
    icon: Thermometer,
  },
  {
    id: "RONGCE",
    label: "RONGCE",
    desc: "Máy đo chất lượng không khí CO2/PM2.5, chênh áp & hồng ngoại",
    icon: Wind,
  },
  {
    id: "YIHUA",
    label: "YIHUA",
    desc: "Trạm hàn vi mạch, máy khò nhiệt & nguồn cấp DC",
    icon: Wrench,
  },
];

function getThumb(p: HomeProduct): string {
  if (Array.isArray(p.images) && p.images[0]) return p.images[0];
  return p.image_url || "";
}

export function HomeClient({ products }: { products: HomeProduct[] }) {
  const [activeBrand, setActiveBrand] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [lang, setLang] = useState<"VN" | "EN">("VN");

  const brandCounts = useMemo(() => {
    const map: Record<string, number> = { ALL: products.length };
    products.forEach((p) => {
      const key = (p.brand || "").toUpperCase();
      map[key] = (map[key] || 0) + 1;
    });
    return map;
  }, [products]);

  const featuredProducts = useMemo(
    () => products.filter((p) => p.is_featured).slice(0, 6),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchBrand =
        activeBrand === "ALL" ||
        (p.brand || "").toUpperCase() === activeBrand.toUpperCase();
      const matchSearch =
        !q ||
        (p.name_vi || "").toLowerCase().includes(q) ||
        (p.name_en || "").toLowerCase().includes(q) ||
        (p.part_number || "").toLowerCase().includes(q) ||
        (p.brand || "").toLowerCase().includes(q) ||
        (p.highlight_vi || "").toLowerCase().includes(q);
      return matchBrand && matchSearch;
    });
  }, [products, activeBrand, searchQuery]);

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-b from-white via-rose-50/40 to-rose-50/70 text-slate-900 overflow-x-clip">
      {/* HÌNH NỀN LOGO VZA ĐỎ MỜ (WATERMARK CỐ ĐỊNH) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 flex items-center justify-center opacity-[0.045]"
      >
        <img
          src="/vza-logo-red.png"
          alt=""
          className="w-[460px] max-w-[80vw] h-auto object-contain select-none"
        />
      </div>

      {/* 1. TOP BAR ĐỎ */}
      <div className="relative z-10 bg-red-700 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="font-medium">
            Chào mừng bạn đến với VZA.COM.VN — Chính hãng 100% • Đầy đủ CO/CQ & Hóa đơn VAT
          </div>
          <div className="hidden sm:block text-rose-100">
            Giao hàng toàn quốc • Hỗ trợ kỹ thuật 1-1
          </div>
        </div>
      </div>

      {/* 2. HEADER TRẮNG + LOGO ĐỎ + Ô TÌM KIẾM VIỀN ĐỎ + HOTLINE ĐỎ */}
      <header className="relative z-30 sticky top-0 bg-white/95 backdrop-blur border-b border-rose-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          {/* Logo VZA đỏ */}
          <Link href="/" className="flex flex-col items-center shrink-0">
            <img
              src="/vza-logo-red.png"
              alt="VZA Logo"
              className="w-12 h-12 object-contain"
            />
            <span className="text-sm font-black tracking-widest text-red-700 leading-none mt-0.5">
              VZA
            </span>
          </Link>

          {/* Ô tìm kiếm viền đỏ */}
          <div className="flex-1 max-w-xl min-w-[240px]">
            <div className="flex rounded-md overflow-hidden border-2 border-red-700 bg-white">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nhập mã sản phẩm (VD: LX935, YIHUA 982D)..."
                className="flex-1 px-4 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-2 text-xs text-slate-400 hover:text-red-700"
                >
                  ✕
                </button>
              )}
              <button
                type="button"
                aria-label="Tìm kiếm"
                className="px-5 bg-red-700 hover:bg-red-800 text-white flex items-center justify-center transition"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 2 Nút Hotline đỏ & VN | EN */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2.5">
              <div className="flex flex-col items-start">
                <span className="text-[10px] font-semibold text-slate-400 ml-2">
                  HOTLINE
                </span>
                <a
                  href="tel:0933935329"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs font-bold shadow-sm transition"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  0933.935.329
                </a>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-[10px] font-semibold text-slate-400 ml-2">
                  HOTLINE
                </span>
                <a
                  href="tel:0898997570"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-red-700 hover:bg-red-800 text-white text-xs font-bold shadow-sm transition"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  0898.997.570
                </a>
              </div>
            </div>

            <div className="flex items-center gap-1.5 pl-3 border-l border-slate-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => setLang("VN")}
                className={lang === "VN" ? "text-red-700" : "text-slate-500 hover:text-red-700"}
              >
                VN
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={() => setLang("EN")}
                className={lang === "EN" ? "text-red-700" : "text-slate-500 hover:text-red-700"}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* THANH MENU NGANG */}
        <nav className="border-t border-rose-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-center gap-6 overflow-x-auto py-2.5 text-xs font-bold tracking-wide whitespace-nowrap">
            <Link href="/" className="text-red-700">
              TRANG CHỦ
            </Link>
            <a href="#brands" className="text-slate-800 hover:text-red-700">
              GIỚI THIỆU
            </a>
            <a href="#all-products" className="text-slate-800 hover:text-red-700">
              SẢN PHẨM
            </a>
            <a href="#featured" className="text-slate-800 hover:text-red-700">
              TIN TỨC & SỰ KIỆN
            </a>
            <a href="#commitments" className="text-slate-800 hover:text-red-700">
              BẢO HÀNH
            </a>
            <a href="https://zalo.me/0933935329" target="_blank" rel="noopener noreferrer" className="text-slate-800 hover:text-red-700">
              HỖ TRỢ
            </a>
            <a href="#footer" className="text-slate-800 hover:text-red-700">
              LIÊN HỆ
            </a>
          </div>
        </nav>
      </header>

      {/* 3. HERO & 3 THƯƠNG HIỆU CHỦ LỰC */}
      <section
        id="brands"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4 w-full"
      >
        <div className="rounded-2xl bg-gradient-to-r from-white/95 via-rose-50/90 to-white/95 border border-rose-200 p-6 sm:p-8 shadow-sm space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold">
              PHÂN PHỐI CHÍNH HÃNG TẠI VIỆT NAM
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Thiết Bị Đo Nhiệt Ẩm, Chất Lượng Không Khí & Trạm Hàn Công Nghiệp
            </h1>
            <p className="text-sm sm:text-base text-slate-600">
              Danh mục chuẩn hóa trực tiếp từ cơ sở dữ liệu sản phẩm thật của{" "}
              <strong className="text-red-700">QINGMAI</strong>,{" "}
              <strong className="text-red-700">RONGCE</strong> và{" "}
              <strong className="text-red-700">YIHUA</strong> — hỗ trợ kỹ thuật 1-1, xuất hóa đơn VAT & cung cấp CO/CQ đầy đủ.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {BRAND_TABS.map((b) => {
              const Icon = b.icon;
              const isActive = activeBrand === b.id;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => {
                    setActiveBrand(b.id);
                    document
                      .getElementById("all-products")
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className={`text-left p-4 rounded-xl border transition flex items-start gap-3.5 bg-white ${
                    isActive
                      ? "border-red-600 ring-2 ring-red-100 shadow-md"
                      : "border-rose-200 hover:border-red-400 shadow-sm"
                  }`}
                >
                  <div className="w-10 h-10 rounded-lg bg-rose-100 text-red-700 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-extrabold text-slate-900">
                        {b.label}
                      </span>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-50 text-red-700 border border-rose-200">
                        {brandCounts[b.id] || 0} mã
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. SẢN PHẨM NỔI BẬT */}
      {featuredProducts.length > 0 && !searchQuery && activeBrand === "ALL" && (
        <section
          id="featured"
          className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-8 w-full"
        >
          <div className="flex items-center justify-between mb-4 border-l-4 border-red-700 pl-3">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900 uppercase">
                Sản Phẩm Đề Xuất
              </h2>
              <p className="text-xs text-slate-500">
                Các dòng thiết bị bán chạy và được kỹ sư nhà máy tin dùng nhất
              </p>
            </div>
            <a
              href="#all-products"
              className="text-xs font-bold text-red-700 hover:underline"
            >
              Xem tất cả »
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredProducts.map((product) => {
              const thumb = getThumb(product);
              return (
                <Link
                  key={`feat-${product.id}`}
                  href={`/san-pham/${product.slug}`}
                  className="group bg-white/95 rounded-2xl border border-rose-200 hover:border-red-600 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
                >
                  <div className="bg-white p-4 border-b border-rose-100 flex items-center justify-center aspect-[4/3]">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={`${product.name_vi} - ${product.part_number}`}
                        className="w-full h-full object-contain group-hover:scale-105 transition"
                      />
                    ) : (
                      <span className="text-xs text-slate-400">
                        Đang cập nhật ảnh
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-rose-50 text-red-700 border border-rose-200">
                          {product.brand}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500">
                          {product.part_number}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-red-700 line-clamp-2">
                        {lang === "VN" ? product.name_vi : product.name_en || product.name_vi}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2">
                        {product.highlight_vi}
                      </p>
                    </div>
                    <div className="pt-2 border-t border-rose-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-700">
                        {product.stock_status || "Sẵn hàng"}
                      </span>
                      <span className="font-bold text-red-700 inline-flex items-center gap-1">
                        Chi tiết <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* 5. DANH SÁCH ĐẦY ĐỦ TẤT CẢ SẢN PHẨM */}
      <main
        id="all-products"
        className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-10 w-full flex-1 space-y-6"
      >
        <div className="bg-white/95 rounded-2xl border border-rose-200 p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">
              Tất Cả Sản Phẩm ({filteredProducts.length})
            </h2>
            <p className="text-xs text-slate-500">
              Đồng bộ trực tiếp từ cơ sở dữ liệu sản phẩm VZA.COM.VN
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveBrand("ALL")}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition inline-flex items-center gap-1.5 ${
                activeBrand === "ALL"
                  ? "bg-red-700 text-white"
                  : "bg-rose-50 text-red-800 hover:bg-rose-100 border border-rose-200"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              Tất cả ({brandCounts.ALL || 0})
            </button>
            {BRAND_TABS.map((b) => (
              <button
                key={`tab-${b.id}`}
                type="button"
                onClick={() => setActiveBrand(b.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  activeBrand === b.id
                    ? "bg-red-700 text-white"
                    : "bg-rose-50 text-red-800 hover:bg-rose-100 border border-rose-200"
                }`}
              >
                {b.label} ({brandCounts[b.id] || 0})
              </button>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white/95 rounded-2xl border border-rose-200 p-12 text-center text-sm text-slate-500">
            Không tìm thấy sản phẩm nào khớp với từ khóa{" "}
            <strong>&ldquo;{searchQuery}&rdquo;</strong>.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => {
              const thumb = getThumb(product);
              return (
                <Link
                  key={product.id}
                  href={`/san-pham/${product.slug}`}
                  className="group bg-white/95 rounded-2xl border border-rose-200 hover:border-red-600 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
                >
                  <div className="bg-white p-3 border-b border-rose-100 flex items-center justify-center aspect-square">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={`${product.name_vi} - ${product.part_number}`}
                        className="w-full h-full object-contain group-hover:scale-105 transition"
                      />
                    ) : (
                      <span className="text-[11px] text-slate-400">
                        Chưa có ảnh
                      </span>
                    )}
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-2.5">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-bold uppercase text-red-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                          {product.brand}
                        </span>
                        <span className="text-[10px] font-mono text-slate-400">
                          {product.part_number}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-slate-900 group-hover:text-red-700 line-clamp-2 leading-snug">
                        {lang === "VN" ? product.name_vi : product.name_en || product.name_vi}
                      </h3>
                    </div>
                    <div className="pt-2 border-t border-rose-100 flex items-center justify-between text-xs">
                      <span className="font-bold text-red-700">
                        Liên hệ
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-rose-400 group-hover:text-red-700" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>

      {/* 6. CAM KẾT B2B */}
      <section
        id="commitments"
        className="relative z-10 bg-white/90 border-t border-rose-200 py-10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 flex items-start gap-3">
            <BadgeCheck className="w-6 h-6 text-red-700 shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                CO/CQ & Hóa đơn VAT 100%
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Đầy đủ chứng từ xuất xứ và chất lượng cho nhà máy, phòng Lab.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 flex items-start gap-3">
            <Truck className="w-6 h-6 text-red-700 shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Giao hàng toàn quốc
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Hỗ trợ giao nhanh tới các KCN trên toàn quốc.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 flex items-start gap-3">
            <Headphones className="w-6 h-6 text-red-700 shrink-0" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Hỗ trợ kỹ thuật 1-1
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Tư vấn chọn model, đầu dò và kết nối RS485 chuẩn xác.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FOOTER TRẮNG HỒNG + CHÂN ĐỎ */}
      <footer
        id="footer"
        className="relative z-10 bg-rose-50 border-t-2 border-red-700 text-slate-700 text-xs"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <img
                src="/vza-logo-red.png"
                alt="VZA Logo"
                className="w-9 h-9 object-contain"
              />
              <span className="font-extrabold text-sm text-red-700">
                CÔNG TY TNHH CÔNG NGHỆ KIM MINH ĐÀI VN
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed">
              Mã số thuế: <strong>3603954971</strong>
              <br />
              Email: kimminhdai0101@gmail.com
            </p>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold text-red-700 uppercase">
              Hỗ trợ khách hàng
            </div>
            <ul className="space-y-1 text-slate-600">
              <li>Hướng dẫn mua hàng</li>
              <li>Chính sách bảo hành</li>
              <li>Chính sách đổi trả</li>
              <li>Bảo mật thông tin</li>
            </ul>
          </div>

          <div className="space-y-1.5">
            <div className="font-bold text-red-700 uppercase">
              Hotline liên hệ
            </div>
            <p className="text-slate-700 leading-relaxed">
              <strong>0933.935.329</strong> - Mr Linh
              <br />
              <strong>0898.997.570</strong> - Hotline Kinh Doanh
            </p>
          </div>
        </div>
        <div className="bg-red-700 text-white text-center py-2.5 text-[11px]">
          © {new Date().getFullYear()} Bản quyền thuộc về VZA.COM.VN (Kim Minh Đài VN)
        </div>
      </footer>
    </div>
  );
}