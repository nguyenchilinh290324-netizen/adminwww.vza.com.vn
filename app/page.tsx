"use client";

import React, { useState, useMemo } from "react";
import {
  CATEGORIES,
  MOCK_PRODUCTS,
  Lang,
  BrandOrigin,
  ProductItem,
} from "@/data/catalog";
import { LanguageToggle } from "@/components/language-toggle";
import {
  Zap,
  Cpu,
  Gauge,
  Cog,
  Wrench,
  Disc,
  Activity,
  Layers,
  Droplet,
  ShieldCheck,
  FlaskConical,
  Package,
  Truck,
  Cable,
  Lightbulb,
  Wind,
  Droplets,
  Building2,
  Search,
  CheckCircle2,
  ArrowUpRight,
  PhoneCall,
  FileText,
  SlidersHorizontal,
  BadgeCheck,
  Headphones,
  X,
  Send,
  Globe2,
  Factory,
  ChevronRight,
} from "lucide-react";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("vi");

  // 4-Level Filtering States
  // Cấp 1: Nhóm ngành (18 nhóm)
  const [activeCategory, setActiveCategory] = useState<string>("cat-01");
  // Cấp 2: Danh mục sản phẩm
  const [activeSubCategory, setActiveSubCategory] = useState<string>("all");
  // Cấp 3: Phân nhóm thương hiệu (1. Trung Quốc | 2. Quốc Tế)
  const [activeBrandOrigin, setActiveBrandOrigin] = useState<
    "all" | BrandOrigin
  >("all");
  // Cấp 4: Tên thương hiệu đi kèm
  const [activeBrand, setActiveBrand] = useState<string>("all");

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProductForQuote, setSelectedProductForQuote] =
    useState<ProductItem | null>(null);

  // Quick Industrial BOM Builder State (4 Cấp)
  const [bomCatId, setBomCatId] = useState<string>("cat-01");
  const [bomOrigin, setBomOrigin] = useState<BrandOrigin>("china");

  const t = {
    topTagline: {
      vi: "VZA.VN — Hệ thống Thương mại Điện tử B2B Thiết Bị Công Nghiệp, Tự Động Hóa & Vật Tư Nhà Máy (MRO)",
      en: "VZA.VN — Enterprise B2B Portal for Industrial Equipment, Automation & Factory MRO Supplies",
    },
    heroBadge: {
      vi: "HỆ SINH THÁI 18 NGÀNH HÀNG VẬT TƯ & THIẾT BỊ CÔNG NGHIỆP TOÀN DIỆN",
      en: "COMPLETE 18-CATEGORY INDUSTRIAL MRO & FACTORY SUPPLY ECOSYSTEM",
    },
    heroTitle: {
      vi: "Cung Ứng Thiết Bị Điện, Tự Động Hóa, Khí Nén, Ngũ Kim & Vật Tư Công Nghiệp B2B",
      en: "Industrial Electrical, Automation, Pneumatics, Hardware & MRO Supply Solutions",
    },
    heroDesc: {
      vi: "Phân phối chính hãng 18 nhóm ngành công nghiệp trọng điểm: Kết nối trực tiếp chuỗi cung ứng Thương hiệu Quốc Tế (Siemens, Schneider, SMC, SKF, 3M...) và Thương hiệu Nội địa Trung Quốc chất lượng cao (CHINT, Inovance, AirTAC, Deli, Hangcha...).",
      en: "Full B2B supply chain across 18 core industrial sectors: Direct sourcing from International Brands (Siemens, Schneider, SMC, SKF, 3M...) and Leading China Brands (CHINT, Inovance, AirTAC, Deli, Hangcha...).",
    },
    searchPlaceholder: {
      vi: "Tìm theo tên sản phẩm, mã thiết bị, thương hiệu (VD: Aptomat, PLC, Siemens, CHINT, AirTAC, SKF)...",
      en: "Search by product, part number, or brand (e.g. Circuit Breaker, PLC, Siemens, CHINT, AirTAC, SKF)...",
    },
    allCategories: {
      vi: "Tất cả 18 Nhóm Ngành",
      en: "All 18 Core Categories",
    },
    allSubCategories: {
      vi: "Tất cả sản phẩm (Cấp 2)",
      en: "All Products (Level 2)",
    },
    requestQuote: {
      vi: "Yêu cầu báo giá (RFQ)",
      en: "Request Quote (RFQ)",
    },
    ctoTitle: {
      vi: "Bộ Chọn Nhanh Danh Mục Vật Tư Dự Án (4 Cấp Độ)",
      en: "4-Level Industrial BOM Quick Configurator",
    },
    ctoSubtitle: {
      vi: "Chọn Nhóm ngành (Cấp 1) → Sản phẩm (Cấp 2) → Xuất xứ (Cấp 3) → Thương hiệu (Cấp 4) để nhận báo giá dự án",
      en: "Select Category (L1) → Product (L2) → Brand Origin (L3) → Specific Brand (L4) to request a formal quotation",
    },
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Zap":
        return <Zap className="w-4 h-4" />;
      case "Cpu":
        return <Cpu className="w-4 h-4" />;
      case "Gauge":
        return <Gauge className="w-4 h-4" />;
      case "Cog":
        return <Cog className="w-4 h-4" />;
      case "Wrench":
        return <Wrench className="w-4 h-4" />;
      case "Disc":
        return <Disc className="w-4 h-4" />;
      case "Activity":
        return <Activity className="w-4 h-4" />;
      case "Layers":
        return <Layers className="w-4 h-4" />;
      case "Droplet":
        return <Droplet className="w-4 h-4" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-4 h-4" />;
      case "FlaskConical":
        return <FlaskConical className="w-4 h-4" />;
      case "Package":
        return <Package className="w-4 h-4" />;
      case "Truck":
        return <Truck className="w-4 h-4" />;
      case "Cable":
        return <Cable className="w-4 h-4" />;
      case "Lightbulb":
        return <Lightbulb className="w-4 h-4" />;
      case "Wind":
        return <Wind className="w-4 h-4" />;
      case "Droplets":
        return <Droplets className="w-4 h-4" />;
      case "Building2":
        return <Building2 className="w-4 h-4" />;
      default:
        return <Layers className="w-4 h-4" />;
    }
  };

  const currentCategoryObj = useMemo(
    () => CATEGORIES.find((c) => c.id === activeCategory),
    [activeCategory]
  );

  // Danh sách thương hiệu Cấp 4 hiển thị tương ứng theo Cấp 1 và Cấp 3
  const availableBrands = useMemo(() => {
    const targetCats = currentCategoryObj ? [currentCategoryObj] : CATEGORIES;
    const chinaSet = new Set<string>();
    const intlSet = new Set<string>();

    targetCats.forEach((c) => {
      c.brandGroups.china.brands.forEach((b) => chinaSet.add(b));
      c.brandGroups.international.brands.forEach((b) => intlSet.add(b));
    });

    return {
      china: Array.from(chinaSet),
      international: Array.from(intlSet),
    };
  }, [currentCategoryObj]);

  const filteredProducts = useMemo(() => {
    const list = MOCK_PRODUCTS.filter((item) => {
      const matchCat =
        activeCategory === "all" || item.categoryId === activeCategory;
      const matchSub =
        activeSubCategory === "all" || item.subCategoryId === activeSubCategory;
      const matchOrigin =
        activeBrandOrigin === "all" || item.brandOrigin === activeBrandOrigin;
      const matchBrand = activeBrand === "all" || item.brand === activeBrand;

      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.vi.toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q) ||
        item.partNumber.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));

      return matchCat && matchSub && matchOrigin && matchBrand && matchSearch;
    });

    // Giới hạn hiển thị 36 thẻ khi chọn "Tất cả" để trang mượt mà
    return activeCategory === "all" && !searchQuery ? list.slice(0, 36) : list;
  }, [
    activeCategory,
    activeSubCategory,
    activeBrandOrigin,
    activeBrand,
    searchQuery,
  ]);

  const bomCategoryObj =
    CATEGORIES.find((c) => c.id === bomCatId) || CATEGORIES[0];
  const [bomSubId, setBomSubId] = useState<string>(
    CATEGORIES[0].subCategories[0].id
  );
  const [bomBrand, setBomBrand] = useState<string>(
    CATEGORIES[0].brandGroups.china.brands[0]
  );

  const handleSelectCategory = (catId: string) => {
    setActiveCategory(catId);
    setActiveSubCategory("all");
    setActiveBrandOrigin("all");
    setActiveBrand("all");
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 1. TOP BAR */}
      <div className="bg-slate-950 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 font-semibold border border-sky-500/30">
              B2B INDUSTRIAL MRO
            </span>
            <span className="font-medium text-slate-200">
              {t.topTagline[lang]}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-400">
              <PhoneCall className="w-3.5 h-3.5 text-sky-400" />
              Portal Dự Án / Kỹ Thuật:{" "}
              <strong className="text-white">vza.com.vn</strong>
            </span>
            <LanguageToggle currentLang={lang} onChange={setLang} />
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="VZA Logo"
              className="w-11 h-11 rounded-xl object-cover shadow-md border border-slate-200"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  VZA<span className="text-sky-600">.VN</span>
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200">
                  18 Core Industrial Sectors
                </span>
              </div>
              <p className="text-xs text-slate-500">
                {lang === "vi"
                  ? "Điện Công Nghiệp • Tự Động Hóa • Khí Nén • Ngũ Kim & Vật Tư MRO"
                  : "Electrical • Automation • Pneumatics • Hardware & Factory MRO"}
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-xl min-w-[260px]">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder[lang]}
                className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#cto-builder"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
            >
              <SlidersHorizontal className="w-4 h-4 text-sky-600" />
              {lang === "vi" ? "Chọn BOM 4 Cấp" : "4-Level BOM"}
            </a>
            <a
              href="#rfq-section"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white shadow-sm transition"
            >
              <FileText className="w-4 h-4" />
              {lang === "vi" ? "Nhận Báo Giá Dự Án" : "Get Project Quote"}
            </a>
          </div>
        </div>

        {/* 18 CORE CATEGORIES NAVIGATION BAR (MENU CẤP 1) */}
        <div className="bg-slate-900 text-white border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1.5 overflow-x-auto py-2 no-scrollbar">
            <button
              type="button"
              onClick={() => handleSelectCategory("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                activeCategory === "all"
                  ? "bg-sky-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              {t.allCategories[lang]}
            </button>

            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 ${
                    isSelected
                      ? "bg-sky-600 text-white shadow"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {getCategoryIcon(cat.iconName)}
                  <span>
                    {cat.code}. {cat.name[lang]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* 3. HERO BANNER + CẤU TRÚC 18 NGÀNH HÀNG CHỦ LỰC */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white py-10 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Cột trái: Thông điệp & Sơ đồ 4 cấp đang chọn */}
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5" />
                {t.heroBadge[lang]}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {t.heroTitle[lang]}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {t.heroDesc[lang]}
              </p>

              {/* Bảng Tóm tắt Nhanh Cấu trúc 4 Cấp của Ngành đang chọn */}
              {currentCategoryObj && (
                <div className="bg-slate-800/90 border border-sky-500/40 rounded-2xl p-4 space-y-3 shadow-lg">
                  <div className="flex items-center justify-between border-b border-slate-700 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded bg-sky-500 text-slate-950 font-extrabold text-xs">
                        {lang === "vi" ? "CẤP 1" : "LEVEL 1"}
                      </span>
                      <span className="text-sm font-bold text-white">
                        {currentCategoryObj.code}.{" "}
                        {currentCategoryObj.name[lang]}
                      </span>
                    </div>
                    <a
                      href="#catalog-section"
                      className="text-xs text-sky-400 hover:underline flex items-center gap-1"
                    >
                      {lang === "vi" ? "Xem sản phẩm" : "View Catalog"}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  {/* Cấp 2 */}
                  <div>
                    <div className="text-[11px] font-semibold text-slate-400 uppercase mb-1.5">
                      {lang === "vi"
                        ? "Menu Cấp 2 — Danh mục Sản Phẩm:"
                        : "Level 2 Menu — Product Categories:"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {currentCategoryObj.subCategories.map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            setActiveSubCategory(sub.id);
                            document
                              .getElementById("catalog-section")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition ${
                            activeSubCategory === sub.id
                              ? "bg-sky-500 text-white border-sky-400"
                              : "bg-slate-900 text-slate-200 border-slate-700 hover:border-sky-400"
                          }`}
                        >
                          {sub.name[lang]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Cấp 3 & Cấp 4 */}
                  <div className="grid sm:grid-cols-2 gap-3 pt-1">
                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/80">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                          <Factory className="w-3.5 h-3.5" />
                          {currentCategoryObj.brandGroups.china.label[lang]}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                          {lang === "vi" ? "Cấp 3 & 4" : "L3 & L4"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {currentCategoryObj.brandGroups.china.brands.map(
                          (b) => (
                            <button
                              key={b}
                              type="button"
                              onClick={() => {
                                setActiveBrandOrigin("china");
                                setActiveBrand(b);
                                document
                                  .getElementById("catalog-section")
                                  ?.scrollIntoView({ behavior: "smooth" });
                              }}
                              className={`px-2 py-0.5 rounded text-xs font-medium border transition ${
                                activeBrand === b
                                  ? "bg-amber-500 text-slate-950 border-amber-400 font-bold"
                                  : "bg-slate-800 text-slate-200 border-slate-700 hover:border-amber-400"
                              }`}
                            >
                              {b}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/80">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                          <Globe2 className="w-3.5 h-3.5" />
                          {
                            currentCategoryObj.brandGroups.international.label[
                              lang
                            ]
                          }
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                          {lang === "vi" ? "Cấp 3 & 4" : "L3 & L4"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {currentCategoryObj.brandGroups.international.brands.map(
                          (b) => (
                            <button
                              key={b}
                              type="button"
                              onClick={() => {
                                setActiveBrandOrigin("international");
                                setActiveBrand(b);
                                document
                                  .getElementById("catalog-section")
                                  ?.scrollIntoView({ behavior: "smooth" });
                              }}
                              className={`px-2 py-0.5 rounded text-xs font-medium border transition ${
                                activeBrand === b
                                  ? "bg-sky-500 text-slate-950 border-sky-400 font-bold"
                                  : "bg-slate-800 text-slate-200 border-slate-700 hover:border-sky-400"
                              }`}
                            >
                              {b}
                            </button>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cột phải: CẤU TRÚC 18 NGÀNH HÀNG CHỦ LỰC (Thay thế cho 5 ngành cũ) */}
            <div className="lg:col-span-5 bg-slate-800/70 border border-slate-700 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div>
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                    {lang === "vi"
                      ? "CẤU TRÚC 18 NGÀNH HÀNG CHỦ LỰC"
                      : "18 CORE INDUSTRIAL PILLARS"}
                  </h2>
                  <p className="text-xs text-slate-400">
                    VZA.VN Industrial MRO Ecosystem
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                  CO/CQ Chính Hãng
                </span>
              </div>

              <div className="space-y-2 max-h-[430px] overflow-y-auto pr-1.5">
                {CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => {
                        handleSelectCategory(cat.id);
                      }}
                      className={`group cursor-pointer p-3 rounded-xl border transition flex items-start gap-3 ${
                        isActive
                          ? "bg-sky-950/80 border-sky-500/70"
                          : "bg-slate-900/70 hover:bg-sky-950/40 border-slate-700/80 hover:border-sky-500/50"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs ${
                          isActive
                            ? "bg-sky-500 text-slate-950"
                            : "bg-sky-500/20 text-sky-400"
                        }`}
                      >
                        {cat.code}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-bold text-white group-hover:text-sky-400 transition">
                            {cat.name[lang]}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400" />
                        </div>
                        <p className="text-xs text-slate-400 truncate mt-0.5">
                          {cat.subCategories
                            .map((s) => s.name[lang])
                            .join(" • ")}
                        </p>
                        <div className="flex items-center gap-2 mt-1.5 text-[11px] text-slate-400">
                          <span className="text-amber-400/90">
                            CN: {cat.brandGroups.china.brands.join(", ")}
                          </span>
                          <span>|</span>
                          <span className="text-sky-400/90 truncate">
                            QT:{" "}
                            {cat.brandGroups.international.brands.join(", ")}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MAIN PRODUCT CATALOG & BỘ LỌC PHÂN TẦNG 4 CẤP */}
      <main
        id="catalog-section"
        className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex-1 w-full"
      >
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-8 shadow-sm space-y-4">
          {/* Header Bộ Lọc */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-3 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-sky-600 uppercase">
                <span>
                  {lang === "vi"
                    ? "Hệ thống danh mục 4 cấp"
                    : "4-Level Category Hierarchy"}
                </span>
                <ChevronRight className="w-3.5 h-3.5" />
                <span>
                  {currentCategoryObj
                    ? `${currentCategoryObj.code}.${currentCategoryObj.name[lang]}`
                    : t.allCategories[lang]}
                </span>
              </div>
              <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">
                {currentCategoryObj
                  ? currentCategoryObj.name[lang]
                  : t.allCategories[lang]}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {currentCategoryObj
                  ? currentCategoryObj.description[lang]
                  : lang === "vi"
                  ? "Hiển thị toàn bộ 18 nhóm ngành công nghiệp, thiết bị tự động hóa và vật tư MRO nhà máy"
                  : "Showing all 18 industrial categories, automation equipment, and factory MRO supplies"}
              </p>
            </div>
            <div className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg">
              {lang === "vi"
                ? `Hiển thị ${filteredProducts.length} dòng sản phẩm`
                : `Showing ${filteredProducts.length} product lines`}
            </div>
          </div>

          {/* CẤP 1: Chọn Nhóm Ngành (18 Nhóm) */}
          <div className="space-y-1.5">
            <div className="text-xs font-bold text-slate-700">
              {lang === "vi"
                ? "Cấp 1 — Nhóm ngành công nghiệp (18 nhóm):"
                : "Level 1 — Industrial Sector (18 Sectors):"}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => handleSelectCategory("all")}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeCategory === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t.allCategories[lang]}
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                    activeCategory === cat.id
                      ? "bg-sky-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat.code}. {cat.name[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* CẤP 2: Danh mục Sản Phẩm */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <div className="text-xs font-bold text-slate-700">
              {lang === "vi"
                ? "Menu Cấp 2 — Danh mục Sản Phẩm:"
                : "Level 2 Menu — Product Category:"}
            </div>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setActiveSubCategory("all")}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeSubCategory === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t.allSubCategories[lang]}
              </button>
              {(currentCategoryObj
                ? currentCategoryObj.subCategories
                : CATEGORIES.flatMap((c) => c.subCategories)
              ).map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setActiveSubCategory(sub.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    activeSubCategory === sub.id
                      ? "bg-sky-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {sub.name[lang]}
                </button>
              ))}
            </div>
          </div>

          {/* CẤP 3: Phân nhóm Thương hiệu (1. Thương hiệu Trung Quốc | 2. Thương hiệu Quốc Tế) */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100">
            <div className="text-xs font-bold text-slate-700">
              {lang === "vi"
                ? "Menu Cấp 3 — Phân nhóm Thương hiệu:"
                : "Level 3 Menu — Brand Origin Group:"}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setActiveBrandOrigin("all");
                  setActiveBrand("all");
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeBrandOrigin === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {lang === "vi"
                  ? "Tất cả thương hiệu"
                  : "All Brand Origins"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveBrandOrigin("china");
                  setActiveBrand("all");
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                  activeBrandOrigin === "china"
                    ? "bg-amber-500 text-slate-950 font-bold shadow-sm"
                    : "bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                }`}
              >
                <Factory className="w-3.5 h-3.5" />
                {lang === "vi"
                  ? "1. Thương hiệu Trung Quốc"
                  : "1. China Brands"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveBrandOrigin("international");
                  setActiveBrand("all");
                }}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${
                  activeBrandOrigin === "international"
                    ? "bg-sky-600 text-white font-bold shadow-sm"
                    : "bg-sky-50 text-sky-800 border border-sky-200 hover:bg-sky-100"
                }`}
              >
                <Globe2 className="w-3.5 h-3.5" />
                {lang === "vi"
                  ? "2. Thương hiệu Quốc Tế"
                  : "2. International Brands"}
              </button>
            </div>
          </div>

          {/* CẤP 4: Tên Thương Hiệu Đi Kèm */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <div className="text-xs font-bold text-slate-700">
              {lang === "vi"
                ? "Danh mục Cấp 4 — Tên thương hiệu đi kèm:"
                : "Level 4 — Specific Brand Names:"}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setActiveBrand("all")}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                  activeBrand === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {lang === "vi" ? "Tất cả hãng" : "All Brands"}
              </button>

              {(activeBrandOrigin === "all" ||
                activeBrandOrigin === "china") &&
                availableBrands.china.map((brand) => (
                  <button
                    key={`cn-${brand}`}
                    type="button"
                    onClick={() => {
                      setActiveBrandOrigin("china");
                      setActiveBrand(brand);
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition ${
                      activeBrand === brand
                        ? "bg-amber-500 text-slate-950 border-amber-500"
                        : "bg-amber-50/70 text-amber-900 border-amber-200 hover:bg-amber-100"
                    }`}
                  >
                    {brand}
                  </button>
                ))}

              {(activeBrandOrigin === "all" ||
                activeBrandOrigin === "international") &&
                availableBrands.international.map((brand) => (
                  <button
                    key={`intl-${brand}`}
                    type="button"
                    onClick={() => {
                      setActiveBrandOrigin("international");
                      setActiveBrand(brand);
                    }}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition ${
                      activeBrand === brand
                        ? "bg-sky-600 text-white border-sky-600"
                        : "bg-sky-50/70 text-sky-900 border-sky-200 hover:bg-sky-100"
                    }`}
                  >
                    {brand}
                  </button>
                ))}
            </div>
          </div>
        </div>

        {/* LƯỚI SẢN PHẨM (KHÔNG HIỂN THỊ GIÁ) */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-sky-500/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div>
                <div className="px-5 pt-4 pb-3 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                    {product.subCategoryLabel[lang]}
                  </span>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${
                      product.brandOrigin === "china"
                        ? "bg-amber-500/15 text-amber-800 border-amber-500/30"
                        : "bg-sky-500/15 text-sky-800 border-sky-500/30"
                    }`}
                  >
                    {product.brandOriginLabel[lang]}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-700 uppercase bg-slate-100 px-2.5 py-0.5 rounded">
                      {product.brand}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      {product.partNumber}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-600 transition leading-snug">
                    {product.name[lang]}
                  </h3>

                  <p className="text-xs text-sky-800 bg-sky-50/90 border border-sky-100 rounded-lg px-3 py-2 font-medium">
                    {product.highlight[lang]}
                  </p>

                  <ul className="space-y-1.5 pt-1">
                    {product.specs.map((spec, i) => (
                      <li
                        key={i}
                        className="text-xs text-slate-600 flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-5 pt-3 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-500 font-medium">
                    {product.stockStatus[lang]}
                  </div>
                  <div className="text-xs font-bold text-sky-700">
                    {product.priceLabel[lang]}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProductForQuote(product)}
                  className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-sky-600 text-white text-xs font-semibold transition flex items-center gap-1.5 shrink-0"
                >
                  <span>{t.requestQuote[lang]}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* 5. BỘ CHỌN NHANH CẤU HÌNH VẬT TƯ 4 CẤP (4-LEVEL BOM BUILDER) */}
      <section
        id="cto-builder"
        className="bg-slate-900 text-white py-12 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              INDUSTRIAL MRO & BOM CONFIGURATOR
            </span>
            <h2 className="text-2xl font-extrabold mt-1">
              {t.ctoTitle[lang]}
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              {t.ctoSubtitle[lang]}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 bg-slate-800/90 p-6 rounded-2xl border border-slate-700">
            {/* Cấp 1 */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                {lang === "vi"
                  ? "Cấp 1: Nhóm ngành (18 nhóm)"
                  : "Level 1: Sector (18 Sectors)"}
              </label>
              <select
                value={bomCatId}
                onChange={(e) => {
                  const newCatId = e.target.value;
                  setBomCatId(newCatId);
                  const found = CATEGORIES.find((c) => c.id === newCatId);
                  if (found) {
                    setBomSubId(found.subCategories[0].id);
                    setBomBrand(found.brandGroups[bomOrigin].brands[0]);
                  }
                }}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.code}. {c.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            {/* Cấp 2 */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                {lang === "vi"
                  ? "Cấp 2: Danh mục Sản Phẩm"
                  : "Level 2: Product Line"}
              </label>
              <select
                value={bomSubId}
                onChange={(e) => setBomSubId(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                {bomCategoryObj.subCategories.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {sub.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            {/* Cấp 3 */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                {lang === "vi"
                  ? "Cấp 3: Phân nhóm Thương hiệu"
                  : "Level 3: Brand Origin"}
              </label>
              <select
                value={bomOrigin}
                onChange={(e) => {
                  const newOrigin = e.target.value as BrandOrigin;
                  setBomOrigin(newOrigin);
                  setBomBrand(
                    bomCategoryObj.brandGroups[newOrigin].brands[0] || ""
                  );
                }}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                <option value="china">
                  {lang === "vi"
                    ? "1. Thương hiệu Trung Quốc"
                    : "1. China Brands"}
                </option>
                <option value="international">
                  {lang === "vi"
                    ? "2. Thương hiệu Quốc Tế"
                    : "2. International Brands"}
                </option>
              </select>
            </div>

            {/* Cấp 4 */}
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                {lang === "vi"
                  ? "Cấp 4: Tên Thương Hiệu"
                  : "Level 4: Brand Name"}
              </label>
              <select
                value={bomBrand}
                onChange={(e) => setBomBrand(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                {bomCategoryObj.brandGroups[bomOrigin].brands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 bg-sky-950/60 border border-sky-500/30 rounded-xl px-5 py-3.5">
            <div className="text-xs sm:text-sm text-sky-200">
              <strong className="text-white">
                {lang === "vi" ? "Tổ hợp đã chọn:" : "Selected BOM:"}
              </strong>{" "}
              {bomCategoryObj.name[lang]} →{" "}
              {
                bomCategoryObj.subCategories.find((s) => s.id === bomSubId)
                  ?.name[lang]
              }{" "}
              →{" "}
              {bomOrigin === "china"
                ? lang === "vi"
                  ? "1. Thương hiệu Trung Quốc"
                  : "1. China Brand"
                : lang === "vi"
                ? "2. Thương hiệu Quốc Tế"
                : "2. International Brand"}{" "}
              → <strong className="text-amber-300">{bomBrand}</strong>
            </div>
            <a
              href="#rfq-section"
              className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition"
            >
              {lang === "vi"
                ? "Gửi Yêu Cầu Báo Giá Danh Mục Này"
                : "Submit This BOM Request"}
            </a>
          </div>
        </div>
      </section>

      {/* 6. RFQ FORM */}
      <section
        id="rfq-section"
        className="py-12 bg-white border-t border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              {lang === "vi"
                ? "Tiêu Chuẩn Cung Ứng Vật Tư Công Nghiệp B2B Tại VZA.VN"
                : "Why Enterprise Clients Choose VZA.VN"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <BadgeCheck className="w-6 h-6 text-sky-600 mb-2" />
                <h3 className="text-sm font-bold">CO/CQ & VAT Invoice</h3>
                <p className="text-xs text-slate-600 mt-1">
                  {lang === "vi"
                    ? "Đầy đủ chứng nhận xuất xứ/chất lượng (CO/CQ) và hóa đơn VAT cho nhà máy FDI & doanh nghiệp."
                    : "Full import documentation, CO/CQ, and VAT invoices for enterprise projects & FDI factories."}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Building2 className="w-6 h-6 text-sky-600 mb-2" />
                <h3 className="text-sm font-bold">18 Core MRO Categories</h3>
                <p className="text-xs text-slate-600 mt-1">
                  {lang === "vi"
                    ? "Tích hợp trọn gói 18 nhóm ngành từ Điện công nghiệp, Tự động hóa, Khí nén đến Bảo hộ & Hóa chất."
                    : "One-stop MRO sourcing across Electrical, Automation, Pneumatics, Fasteners, PPE & Chemicals."}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Truck className="w-6 h-6 text-sky-600 mb-2" />
                <h3 className="text-sm font-bold">Fast Factory Delivery</h3>
                <p className="text-xs text-slate-600 mt-1">
                  {lang === "vi"
                    ? "Giao hàng nhanh tận nhà máy tại các KCN Bắc Ninh, Bắc Giang, Hà Nội, Hải Phòng và toàn quốc."
                    : "Prompt delivery directly to industrial zones and manufacturing plants nationwide."}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Headphones className="w-6 h-6 text-sky-600 mb-2" />
                <h3 className="text-sm font-bold">OEM & Cross-Reference</h3>
                <p className="text-xs text-slate-600 mt-1">
                  {lang === "vi"
                    ? "Hỗ trợ tra cứu mã tương đương giữa Thương hiệu Quốc Tế và Thương hiệu Trung Quốc tối ưu chi phí."
                    : "Technical cross-referencing between International and China Tier-1 brands to optimize BOM cost."}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
            <h3 className="text-lg font-bold">
              {lang === "vi"
                ? "Yêu Cầu Báo Giá Dự Án (RFQ) / Gửi Danh Mục BOM"
                : "Request a Formal B2B Quotation (RFQ)"}
            </h3>
            <p className="text-xs text-slate-400 mt-1 mb-5">
              {lang === "vi"
                ? "Gửi danh mục vật tư (BOM) hoặc mã thiết bị, phòng dự án VZA.VN sẽ phản hồi báo giá ngay."
                : "Submit your BOM or part numbers for a prompt engineering quotation."}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  lang === "vi"
                    ? "Cảm ơn Quý khách! Yêu cầu báo giá đã được ghi nhận trên hệ thống VZA.VN."
                    : "Thank you! Your RFQ has been recorded by VZA.VN."
                );
              }}
              className="space-y-3.5"
            >
              <div className="grid sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  placeholder={
                    lang === "vi" ? "Tên Công ty / Nhà máy *" : "Company Name *"
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400"
                />
                <input
                  type="tel"
                  required
                  placeholder={
                    lang === "vi"
                      ? "Số điện thoại / Zalo *"
                      : "Phone / Zalo / WhatsApp *"
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400"
                />
              </div>
              <input
                type="email"
                placeholder={
                  lang === "vi"
                    ? "Email nhận bảng báo giá & Catalog PDF"
                    : "Email for Formal Quote & Datasheet"
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400"
              />
              <textarea
                rows={3}
                defaultValue={
                  selectedProductForQuote
                    ? `RFQ: ${selectedProductForQuote.name[lang]} - Brand: ${selectedProductForQuote.brand} (${selectedProductForQuote.partNumber})`
                    : ""
                }
                placeholder={
                  lang === "vi"
                    ? "Nhập tên thiết bị, mã Model/Part Number, thương hiệu và số lượng cần báo giá..."
                    : "Enter item descriptions, part numbers, brands, and quantities..."
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm transition flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {lang === "vi" ? "Gửi Yêu Cầu Báo Giá Ngay" : "Send RFQ Request"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Modal Báo Giá Nhanh */}
      {selectedProductForQuote && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-mono text-sky-600 font-bold">
                  {selectedProductForQuote.partNumber} •{" "}
                  {selectedProductForQuote.brand}
                </span>
                <h3 className="text-base font-bold text-slate-900">
                  {selectedProductForQuote.name[lang]}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProductForQuote(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="text-xs text-slate-600 space-y-1 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
              <div className="font-semibold text-slate-900 mb-1">
                {lang === "vi" ? "Thông tin danh mục:" : "Item Specifications:"}
              </div>
              {selectedProductForQuote.specs.map((s, idx) => (
                <div key={idx}>• {s}</div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  lang === "vi"
                    ? `Đã gửi yêu cầu báo giá cho: ${selectedProductForQuote.name.vi}`
                    : `RFQ submitted for: ${selectedProductForQuote.name.en}`
                );
                setSelectedProductForQuote(null);
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                placeholder={
                  lang === "vi"
                    ? "Họ tên & Tên công ty *"
                    : "Full Name & Company *"
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="tel"
                required
                placeholder={
                  lang === "vi" ? "Số điện thoại / Zalo *" : "Phone / Zalo *"
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                rows={2}
                placeholder={
                  lang === "vi"
                    ? "Ghi chú mã Model cụ thể hoặc số lượng cần mua..."
                    : "Specify model numbers or required quantities..."
                }
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProductForQuote(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  {lang === "vi" ? "Đóng" : "Close"}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold"
                >
                  {lang === "vi" ? "Gửi Yêu Cầu Báo Giá" : "Submit RFQ"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-bold text-white">VZA.VN</span> —{" "}
            {lang === "vi"
              ? "Hệ thống Thương mại Điện tử B2B Thiết bị Công nghiệp, Tự động hóa & Vật tư MRO Nhà máy."
              : "Enterprise B2B Portal for Industrial Equipment, Automation & Factory MRO Supplies."}
          </div>
          <div>
            © {new Date().getFullYear()} VZA.VN. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}