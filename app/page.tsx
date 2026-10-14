"use client";

import React, { useState, useMemo } from "react";
import {
  CATEGORIES,
  MOCK_PRODUCTS,
  Lang,
  ProductItem,
} from "@/data/catalog";
import { LanguageToggle } from "@/components/language-toggle";
import {
  Server,
  Cpu,
  Network,
  HardDrive,
  ShieldCheck,
  Search,
  CheckCircle2,
  ArrowUpRight,
  PhoneCall,
  FileText,
  SlidersHorizontal,
  Layers,
  Zap,
  Building2,
  Truck,
  BadgeCheck,
  Headphones,
  X,
  Send,
} from "lucide-react";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("vi");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [activeSubCategory, setActiveSubCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProductForQuote, setSelectedProductForQuote] =
    useState<ProductItem | null>(null);

  // Quick CTO Server Configurator State
  const [ctoFormFactor, setCtoFormFactor] = useState("Rack 2U");
  const [ctoCpuCount, setCtoCpuCount] = useState("Dual Socket (2 CPU)");
  const [ctoRamSize, setCtoRamSize] = useState("128GB DDR5 ECC");
  const [ctoStorage, setCtoStorage] = useState("4x 1.92TB NVMe Enterprise");

  const t = {
    topTagline: {
      vi: "VZA.VN — Hệ thống Thương mại Điện tử B2B Máy Chủ, Máy Trạm, Thiết Bị Mạng & Hạ Tầng Phòng Máy",
      zh: "VZA.VN — 企业级服务器、工作站、网络设备与数据中心基础设施B2B采购平台",
      en: "VZA.VN — Enterprise B2B Portal for Servers, Workstations, Networking & Data Center Infrastructure",
    },
    heroBadge: {
      vi: "GIẢI PHÁP HẠ TẦNG CNTT & TRUNG TÂM DỮ LIỆU TOÀN DIỆN",
      zh: "企业级IT算力底座与数据中心基础设施一站式供应",
      en: "COMPLETE ENTERPRISE IT & DATA CENTER INFRASTRUCTURE",
    },
    heroTitle: {
      vi: "Cung Cấp Máy Chủ Server, Workstation & Hạ Tầng Phòng Máy Chuẩn Doanh Nghiệp",
      zh: "专业提供服务器、图形工作站、企业网络与机房精密基础设施",
      en: "Enterprise Servers, Workstations, Networking & Data Center Solutions",
    },
    heroDesc: {
      vi: "Phân phối chính hãng & tùy chỉnh cấu hình theo yêu cầu (CTO): Máy chủ Tháp/Rack/GPU AI, Máy trạm CAD/3D, Switch/Router/Quản lý hành vi mạng, RAM/SSD Server và Điều hòa chính xác, UPS, Tủ Rack.",
      zh: "涵盖塔式/机架式/GPU/模块化/边缘服务器、专业工作站、交换路由与上网行为管理、服务器内存存储及精密空调、UPS电源、标准机柜。",
      en: "Full lineup of Tower/Rack/GPU/Modular/Edge Servers, Workstations, Switches/Routers/Access Audit, ECC Memory/Enterprise Storage, Precision Cooling, Online UPS & Server Racks.",
    },
    searchPlaceholder: {
      vi: "Tìm theo tên thiết bị, mã Part Number, cấu hình (VD: Rack 2U, GPU, DDR5, UPS, 42U)...",
      zh: "搜索产品名称、型号、配置关键词 (例如: 机架式服务器, GPU, 交换机, 内存, 精密空调, 42U)...",
      en: "Search by model, part number, or spec (e.g. Rack 2U, GPU, Switch, DDR5, UPS, 42U)...",
    },
    allCategories: {
      vi: "Tất cả 5 Nhóm Ngành (16 SP mẫu)",
      zh: "全部五大核心产品线",
      en: "All 5 Core Categories",
    },
    allSubCategories: {
      vi: "Tất cả danh mục con",
      zh: "全部子分类",
      en: "All Subcategories",
    },
    requestQuote: {
      vi: "Báo giá / Đặt cấu hình",
      zh: "立即询价 / 定制配置",
      en: "Request Quote / CTO",
    },
    ctoTitle: {
      vi: "Bộ Xây Dựng Cấu Hình Máy Chủ Nhanh (CTO Server Builder)",
      zh: "服务器快速按需定制配置器 (CTO Configurator)",
      en: "Quick CTO Server Configurator",
    },
    ctoSubtitle: {
      vi: "Chọn thông số dự án của bạn để kỹ sư VZA.VN gửi báo giá & Datasheet chi tiết trong 15 phút",
      zh: "选择您的算力与存储需求，VZA技术工程师将在15分钟内出具详细配置单与报价",
      en: "Select your target specs to receive a tailored BOM & formal quotation within 15 minutes",
    },
  };

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "Server":
        return <Server className="w-5 h-5" />;
      case "Cpu":
        return <Cpu className="w-5 h-5" />;
      case "Network":
        return <Network className="w-5 h-5" />;
      case "HardDrive":
        return <HardDrive className="w-5 h-5" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter((item) => {
      const matchCat =
        activeCategory === "all" || item.categoryId === activeCategory;
      const matchSub =
        activeSubCategory === "all" || item.subCategoryId === activeSubCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        item.name.vi.toLowerCase().includes(q) ||
        item.name.zh.toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q) ||
        item.partNumber.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));

      return matchCat && matchSub && matchSearch;
    });
  }, [activeCategory, activeSubCategory, searchQuery]);

  const currentCategoryObj = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* 1. TOP BAR */}
      <div className="bg-slate-950 text-slate-300 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 font-semibold border border-sky-500/30">
              B2B ENTERPRISE
            </span>
            <span className="font-medium text-slate-200">
              {t.topTagline[lang]}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-400">
              <PhoneCall className="w-3.5 h-3.5 text-sky-400" />
              Hotline Dự Án / Kỹ Thuật: <strong className="text-white">vza.vn</strong>
            </span>
            <LanguageToggle currentLang={lang} onChange={setLang} />
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Brand Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-600 to-slate-900 flex items-center justify-center text-white font-black text-lg shadow-md">
              VZA
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  VZA<span className="text-sky-600">.VN</span>
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200">
                  Data Center & IT Hardware
                </span>
              </div>
              <p className="text-xs text-slate-500">
                服务器 • 工作站 • 网络设备 • 服务器配件 • 基础设施
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl min-w-[260px]">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.searchPlaceholder[lang]}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white transition-all"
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

          {/* Quick Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href="#cto-builder"
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition"
            >
              <SlidersHorizontal className="w-4 h-4 text-sky-600" />
              {lang === "vi"
                ? "Tự chọn cấu hình CTO"
                : lang === "zh"
                ? "CTO算力配置器"
                : "CTO Builder"}
            </a>
            <a
              href="#rfq-section"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white shadow-sm transition"
            >
              <FileText className="w-4 h-4" />
              {lang === "vi"
                ? "Nhận Báo Giá Dự Án"
                : lang === "zh"
                ? "获取项目报价单"
                : "Get Project Quote"}
            </a>
          </div>
        </div>

        {/* 5 CORE CATEGORIES NAVIGATION BAR */}
        <div className="bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto py-2 no-scrollbar">
            <button
              type="button"
              onClick={() => {
                setActiveCategory("all");
                setActiveSubCategory("all");
              }}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-2 ${
                activeCategory === "all"
                  ? "bg-sky-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Layers className="w-4 h-4" />
              {t.allCategories[lang]}
            </button>

            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setActiveSubCategory("all");
                  }}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition flex items-center gap-2 ${
                    isSelected
                      ? "bg-sky-600 text-white shadow"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`}
                >
                  {getCategoryIcon(cat.iconName)}
                  <span>{cat.name[lang]}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                    {cat.subCategories.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* 3. HERO BANNER & 5-PILLAR MATRIX */}
      <section className="relative bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white py-12 border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/30 text-sky-300 text-xs font-semibold">
                <Zap className="w-3.5 h-3.5" />
                {t.heroBadge[lang]}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {t.heroTitle[lang]}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {t.heroDesc[lang]}
              </p>

              {/* Quick Pill Badges of all 15 Subcategories */}
              <div className="pt-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                  {lang === "vi"
                    ? "Danh mục 15 phân khúc chuyên sâu (Bấm để lọc nhanh):"
                    : lang === "zh"
                    ? "15大核心细分产品线 (点击快速筛选):"
                    : "15 Specialized Hardware Sub-Sectors (Click to Filter):"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.flatMap((c) =>
                    c.subCategories.map((sub) => (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => {
                          setActiveCategory(c.id);
                          setActiveSubCategory(sub.id);
                          const el = document.getElementById("catalog-section");
                          el?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium border transition ${
                          activeSubCategory === sub.id
                            ? "bg-sky-500 text-white border-sky-400"
                            : "bg-slate-800/80 text-slate-200 border-slate-700 hover:border-sky-500 hover:text-white"
                        }`}
                      >
                        {sub.name[lang]}
                      </button>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Right Card: 5 Category Overview Matrix */}
            <div className="lg:col-span-5 bg-slate-800/70 border border-slate-700 rounded-2xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div>
                  <h2 className="text-sm font-bold text-white uppercase tracking-wider">
                    {lang === "vi"
                      ? "Cấu Trúc 5 Ngành Hàng Chủ Lực"
                      : lang === "zh"
                      ? "五大核心业务架构"
                      : "5 Core Hardware Pillars"}
                  </h2>
                  <p className="text-xs text-slate-400">
                    VZA.VN Enterprise Hardware Ecosystem
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
                  CO/CQ Chính Hãng
                </span>
              </div>

              <div className="space-y-2.5">
                {CATEGORIES.map((cat, idx) => (
                  <div
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setActiveSubCategory("all");
                      const el = document.getElementById("catalog-section");
                      el?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="group cursor-pointer p-3 rounded-xl bg-slate-900/70 hover:bg-sky-950/60 border border-slate-700/80 hover:border-sky-500/50 transition flex items-start gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center shrink-0 mt-0.5 font-bold text-xs">
                      0{idx + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-bold text-white group-hover:text-sky-400 transition">
                          {cat.name[lang]}
                        </h3>
                        <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-sky-400" />
                      </div>
                      <p className="text-xs text-slate-400 truncate mt-0.5">
                        {cat.subCategories.map((s) => s.name[lang]).join(" • ")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MAIN PRODUCT CATALOG & SUBCATEGORY FILTER */}
      <main id="catalog-section" className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex-1 w-full">
        {/* Category Header & Subcategory Pills */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">
                {currentCategoryObj
                  ? currentCategoryObj.name[lang]
                  : t.allCategories[lang]}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {currentCategoryObj
                  ? currentCategoryObj.description[lang]
                  : lang === "vi"
                  ? "Hiển thị toàn bộ danh mục Máy chủ, Máy trạm, Thiết bị mạng, Linh kiện & Hạ tầng phòng máy"
                  : lang === "zh"
                  ? "展示全部服务器、工作站、网络设备、配件与机房基础设施产品"
                  : "Showing all Servers, Workstations, Networking, Components & Infrastructure"}
              </p>
            </div>
            <div className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg">
              {lang === "vi"
                ? `Hiển thị ${filteredProducts.length} cấu hình tiêu biểu`
                : lang === "zh"
                ? `共显示 ${filteredProducts.length} 款代表型号`
                : `Showing ${filteredProducts.length} configurations`}
            </div>
          </div>

          {/* Subcategory Filter Bar */}
          <div className="pt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 mr-1">
              {lang === "vi"
                ? "Phân loại chi tiết:"
                : lang === "zh"
                ? "细分品类:"
                : "Subcategory:"}
            </span>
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

        {/* Product Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-sky-500/70 shadow-sm hover:shadow-md transition-all flex flex-col justify-between overflow-hidden group"
            >
              <div>
                {/* Card Top Metadata */}
                <div className="px-5 pt-4 pb-3 bg-slate-50/80 border-b border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-200">
                    {product.subCategoryLabel[lang]}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {product.badge && (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-amber-500/15 text-amber-700 border border-amber-500/30">
                        {product.badge}
                      </span>
                    )}
                    <span className="text-[11px] font-mono text-slate-500">
                      {product.partNumber}
                    </span>
                  </div>
                </div>

                {/* Product Body */}
                <div className="p-5 space-y-3.5">
                  <div className="text-xs font-semibold text-slate-400 uppercase">
                    {product.brand}
                  </div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-sky-600 transition leading-snug">
                    {product.name[lang]}
                  </h3>

                  <p className="text-xs text-sky-800 bg-sky-50/90 border border-sky-100 rounded-lg px-3 py-2 font-medium">
                    {product.highlight[lang]}
                  </p>

                  {/* Technical Specs List */}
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

              {/* Card Footer CTA */}
              <div className="p-5 pt-3 border-t border-slate-100 bg-slate-50/40 flex items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-400">
                    {product.stockStatus[lang]}
                  </div>
                  <div className="text-sm font-extrabold text-slate-900">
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

      {/* 5. QUICK CTO SERVER CONFIGURATOR SECTION */}
      <section
        id="cto-builder"
        className="bg-slate-900 text-white py-12 border-t border-slate-800"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-8">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
              CONFIGURE TO ORDER (CTO)
            </span>
            <h2 className="text-2xl font-extrabold mt-1">
              {t.ctoTitle[lang]}
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              {t.ctoSubtitle[lang]}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-4 bg-slate-800/90 p-6 rounded-2xl border border-slate-700">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                1. Kiểu dáng Máy chủ / 机箱形态
              </label>
              <select
                value={ctoFormFactor}
                onChange={(e) => setCtoFormFactor(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                <option value="Tower 5U">Tower Server (塔式服务器)</option>
                <option value="Rack 1U">Rack Server 1U (1U机架式)</option>
                <option value="Rack 2U">Rack Server 2U (2U机架式)</option>
                <option value="GPU Server 4U">GPU Server 4U (4U 8卡GPU服务器)</option>
                <option value="Modular 2U4N">Modular 2U 4-Node (模块化服务器)</option>
                <option value="Edge Server">Edge Server (边缘服务器)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                2. Vi xử lý CPU / 处理器配置
              </label>
              <select
                value={ctoCpuCount}
                onChange={(e) => setCtoCpuCount(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                <option value="Single Xeon Silver">1x Intel Xeon Silver (12C-16C)</option>
                <option value="Dual Socket (2 CPU)">2x Intel Xeon Gold (32C-64C)</option>
                <option value="Dual Xeon Platinum">2x Intel Xeon Platinum (AI/HPC)</option>
                <option value="Dual AMD EPYC">2x AMD EPYC 9004 Series</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                3. Bộ nhớ RAM ECC / 内存容量
              </label>
              <select
                value={ctoRamSize}
                onChange={(e) => setCtoRamSize(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                <option value="64GB DDR5 ECC">64GB (2x 32GB) DDR5 ECC RDIMM</option>
                <option value="128GB DDR5 ECC">128GB (4x 32GB) DDR5 ECC RDIMM</option>
                <option value="256GB DDR5 ECC">256GB (4x 64GB) DDR5 ECC RDIMM</option>
                <option value="512GB+ DDR5 ECC">512GB - 2TB DDR5 Enterprise</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-2">
                4. Lưu trữ RAID / 企业级存储
              </label>
              <select
                value={ctoStorage}
                onChange={(e) => setCtoStorage(e.target.value)}
                className="w-full rounded-xl bg-slate-900 border border-slate-700 px-3 py-2.5 text-sm text-white"
              >
                <option value="2x 960GB SSD + 4x 8TB SAS">2x 960GB SSD + 4x 8TB SAS HDD</option>
                <option value="4x 1.92TB NVMe Enterprise">4x 1.92TB NVMe U.2 Enterprise</option>
                <option value="8x 3.84TB NVMe RAID 10">8x 3.84TB NVMe All-Flash Array</option>
                <option value="12x 16TB SAS Enterprise">12x 16TB Enterprise Storage</option>
              </select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 bg-sky-950/60 border border-sky-500/30 rounded-xl px-5 py-3.5">
            <div className="text-xs sm:text-sm text-sky-200">
              <strong className="text-white">Cấu hình đang chọn:</strong>{" "}
              {ctoFormFactor} • {ctoCpuCount} • {ctoRamSize} • {ctoStorage}
            </div>
            <a
              href="#rfq-section"
              className="px-4 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition"
            >
              {lang === "vi"
                ? "Gửi Yêu Cầu Báo Giá Cấu Hình Này"
                : lang === "zh"
                ? "提交此CTO配置询价"
                : "Submit This CTO Configuration"}
            </a>
          </div>
        </div>
      </section>

      {/* 6. B2B ADVANTAGES & RFQ FORM */}
      <section id="rfq-section" className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900">
              {lang === "vi"
                ? "Tiêu Chuẩn Cung Ứng Hạ Tầng CNTT B2B Tại VZA.VN"
                : lang === "zh"
                ? "VZA.VN 企业级IT与机房工程服务标准"
                : "Why Enterprise Clients Choose VZA.VN"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <BadgeCheck className="w-6 h-6 text-sky-600 mb-2" />
                <h3 className="text-sm font-bold">Chứng nhận CO/CQ & Hóa đơn VAT</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Đầy đủ hồ sơ nhập khẩu chính ngạch, CO/CQ, Packing List phục vụ đấu thầu dự án và nhà máy FDI.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Building2 className="w-6 h-6 text-sky-600 mb-2" />
                <h3 className="text-sm font-bold">Thiết kế trọn gói Phòng Server</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Tư vấn đồng bộ từ Tủ Rack, UPS, Điều hòa chính xác đến Switch Core, Tường lửa và cụm Server ảo hóa.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Truck className="w-6 h-6 text-sky-600 mb-2" />
                <h3 className="text-sm font-bold">Giao hàng & Lắp đặt tận nơi</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Kho hàng Bắc - Nam, hỗ trợ kỹ sư lắp đặt lên tủ Rack, cấu hình RAID, iDRAC/iLO và bàn giao tận nơi.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <Headphones className="w-6 h-6 text-sky-600 mb-2" />
                <h3 className="text-sm font-bold">Bảo hành 36 tháng & SLA 24/7</h3>
                <p className="text-xs text-slate-600 mt-1">
                  Hỗ trợ kỹ thuật 24/7, linh kiện RAM/SSD/PSU dự phòng sẵn kho đảm bảo hệ thống chạy liên tục.
                </p>
              </div>
            </div>
          </div>

          {/* Quick RFQ Form */}
          <div className="lg:col-span-6 bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-lg">
            <h3 className="text-lg font-bold">
              {lang === "vi"
                ? "Yêu Cầu Báo Giá Dự Án (RFQ) / Tư Vấn Kỹ Thuật"
                : lang === "zh"
                ? "在线提交项目询价单 (RFQ)"
                : "Request a Formal B2B Quotation (RFQ)"}
            </h3>
            <p className="text-xs text-slate-400 mt-1 mb-5">
              {lang === "vi"
                ? "Gửi danh mục BOM hoặc yêu cầu kỹ thuật, phòng dự án VZA.VN sẽ phản hồi ngay."
                : "提交您的配置需求或BOM清单，我们的售前工程师将尽快与您联系。"}
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  "Cảm ơn anh/chị! Yêu cầu báo giá đã được ghi nhận trên hệ thống VZA.VN."
                );
              }}
              className="space-y-3.5"
            >
              <div className="grid sm:grid-cols-2 gap-3.5">
                <input
                  type="text"
                  required
                  placeholder="Tên công ty / Doanh nghiệp *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400"
                />
                <input
                  type="tel"
                  required
                  placeholder="Số điện thoại / Zalo / WeChat *"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400"
                />
              </div>
              <input
                type="email"
                placeholder="Email nhận báo giá PDF & Datasheet"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400"
              />
              <textarea
                rows={3}
                defaultValue={
                  selectedProductForQuote
                    ? `Yêu cầu báo giá: ${selectedProductForQuote.name.vi} (${selectedProductForQuote.partNumber})`
                    : ""
                }
                placeholder="Nhập model máy chủ, số lượng RAM/SSD, Switch hoặc công suất UPS / Điều hòa chính xác cần báo giá..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-sm text-white placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm transition flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                {lang === "vi"
                  ? "Gửi Yêu Cầu Báo Giá Ngay"
                  : lang === "zh"
                  ? "立即发送询价单"
                  : "Send RFQ Request"}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Quote Modal if user clicked on a specific product */}
      {selectedProductForQuote && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
              <div>
                <span className="text-xs font-mono text-sky-600 font-bold">
                  {selectedProductForQuote.partNumber}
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
                Thông số kỹ thuật tiêu chuẩn:
              </div>
              {selectedProductForQuote.specs.map((s, idx) => (
                <div key={idx}>• {s}</div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert(
                  `Đã gửi yêu cầu báo giá cho mã: ${selectedProductForQuote.partNumber}`
                );
                setSelectedProductForQuote(null);
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                placeholder="Họ tên & Đơn vị mua hàng *"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <input
                type="tel"
                required
                placeholder="Số điện thoại / Zalo liên hệ *"
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Ghi chú nâng cấp CPU, RAM, ổ cứng hoặc số lượng cần đặt..."
                className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProductForQuote(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-semibold"
                >
                  Đóng
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold"
                >
                  Xác nhận gửi báo giá
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. FOOTER */}
      <footer className="bg-slate-950 text-slate-400 text-xs py-10 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="font-bold text-white">VZA.VN</span> — Hệ thống Thương Mại Điện Tử Máy Chủ, Máy Trạm, Thiết Bị Mạng & Hạ Tầng Data Center.
          </div>
          <div>
            © {new Date().getFullYear()} VZA.VN. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
