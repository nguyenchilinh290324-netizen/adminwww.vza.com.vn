export type Lang = "vi" | "en";

export type BrandOrigin = "china" | "international";

export interface SubCategoryItem {
  id: string;
  indexNumber: number;
  name: {
    vi: string;
    en: string;
  };
}

export interface BrandGroup {
  origin: BrandOrigin;
  label: {
    vi: string;
    en: string;
  };
  brands: string[];
}

export interface CategoryItem {
  id: string;
  code: string;
  iconName: string;
  name: {
    vi: string;
    en: string;
  };
  description: {
    vi: string;
    en: string;
  };
  subCategories: SubCategoryItem[]; // Menu Cấp 2: Danh mục sản phẩm
  brandGroups: {
    china: BrandGroup; // Menu Cấp 3 (1. Thương hiệu Trung Quốc) + Cấp 4
    international: BrandGroup; // Menu Cấp 3 (2. Thương hiệu Quốc Tế) + Cấp 4
  };
}

export interface ProductItem {
  id: string;
  partNumber: string;
  categoryId: string;
  subCategoryId: string;
  subCategoryLabel: {
    vi: string;
    en: string;
  };
  brandOrigin: BrandOrigin;
  brandOriginLabel: {
    vi: string;
    en: string;
  };
  brand: string;
  badge?: string;
  name: {
    vi: string;
    en: string;
  };
  highlight: {
    vi: string;
    en: string;
  };
  specs: string[];
  stockStatus: {
    vi: string;
    en: string;
  };
  priceLabel: {
    vi: string;
    en: string;
  };
}

export const CATEGORIES: CategoryItem[] = [
  {
    id: "cat-01",
    code: "01",
    iconName: "Zap",
    name: { vi: "Điện công nghiệp", en: "Industrial Electrical" },
    description: {
      vi: "Thiết bị đóng cắt, điều khiển và bảo vệ nguồn điện công nghiệp chuẩn nhà máy",
      en: "Industrial power distribution, circuit protection, and control equipment",
    },
    subCategories: [
      { id: "cat-01-sub-1", indexNumber: 1, name: { vi: "1. Aptomat (CB)", en: "1. Circuit Breakers (CB)" } },
      { id: "cat-01-sub-2", indexNumber: 2, name: { vi: "2. Khởi động từ", en: "2. Contactors" } },
      { id: "cat-01-sub-3", indexNumber: 3, name: { vi: "3. PLC", en: "3. PLC Controllers" } },
      { id: "cat-01-sub-4", indexNumber: 4, name: { vi: "4. Biến tần", en: "4. Frequency Inverters (VFD)" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["CHINT", "Delixi", "Inovance", "INVT"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Siemens", "Schneider", "ABB", "Eaton"],
      },
    },
  },
  {
    id: "cat-02",
    code: "02",
    iconName: "Cpu",
    name: { vi: "Tự động hóa", en: "Industrial Automation" },
    description: {
      vi: "Giải pháp điều khiển tự động hóa dây chuyền, Servo, Robot và màn hình HMI",
      en: "Factory automation systems, PLC, Servo drives, industrial robots & HMI",
    },
    subCategories: [
      { id: "cat-02-sub-1", indexNumber: 1, name: { vi: "1. PLC", en: "1. PLC Systems" } },
      { id: "cat-02-sub-2", indexNumber: 2, name: { vi: "2. Servo", en: "2. Servo Motors & Drives" } },
      { id: "cat-02-sub-3", indexNumber: 3, name: { vi: "3. Robot công nghiệp", en: "3. Industrial Robots" } },
      { id: "cat-02-sub-4", indexNumber: 4, name: { vi: "4. Màn hình HMI", en: "4. HMI Touch Panels" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Inovance", "Xinje", "HCFA", "Estun"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Siemens", "Omron", "Mitsubishi", "Keyence", "FANUC"],
      },
    },
  },
  {
    id: "cat-03",
    code: "03",
    iconName: "Gauge",
    name: { vi: "Khí nén & Thủy lực", en: "Pneumatics & Hydraulics" },
    description: {
      vi: "Hệ thống xi lanh, van điện từ, bộ lọc khí nén và trạm nguồn thủy lực",
      en: "Pneumatic cylinders, solenoid valves, hydraulic cylinders & power units",
    },
    subCategories: [
      { id: "cat-03-sub-1", indexNumber: 1, name: { vi: "1. Xi lanh khí", en: "1. Pneumatic Cylinders" } },
      { id: "cat-03-sub-2", indexNumber: 2, name: { vi: "2. Van điện từ", en: "2. Solenoid Valves" } },
      { id: "cat-03-sub-3", indexNumber: 3, name: { vi: "3. Xi lanh dầu", en: "3. Hydraulic Cylinders" } },
      { id: "cat-03-sub-4", indexNumber: 4, name: { vi: "4. Trạm thủy lực", en: "4. Hydraulic Power Units" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["AirTAC", "SNS", "EMC"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["SMC", "Festo", "Parker", "Bosch Rexroth"],
      },
    },
  },
  {
    id: "cat-04",
    code: "04",
    iconName: "Cog",
    name: { vi: "Truyền động cơ khí", en: "Mechanical Transmission" },
    description: {
      vi: "Vòng bi bạc đạn, dây curoa đồng bộ, xích tải và hộp giảm tốc chính xác",
      en: "Bearings, timing belts, roller chains, and industrial gearboxes",
    },
    subCategories: [
      { id: "cat-04-sub-1", indexNumber: 1, name: { vi: "1. Vòng bi (Bạc đạn)", en: "1. Industrial Bearings" } },
      { id: "cat-04-sub-2", indexNumber: 2, name: { vi: "2. Dây curoa đồng bộ", en: "2. Timing Belts" } },
      { id: "cat-04-sub-3", indexNumber: 3, name: { vi: "3. Xích công nghiệp", en: "3. Industrial Chains" } },
      { id: "cat-04-sub-4", indexNumber: 4, name: { vi: "4. Hộp giảm tốc", en: "4. Speed Reducers & Gearboxes" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["HRB", "ZWZ", "LYC", "NGC"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["SKF", "NSK", "FAG", "THK", "SEW"],
      },
    },
  },
  {
    id: "cat-05",
    code: "05",
    iconName: "Wrench",
    name: { vi: "Dụng cụ ngũ kim", en: "Hardware & Power Tools" },
    description: {
      vi: "Dụng cụ cầm tay và dụng cụ điện chuyên dụng cho bảo trì & lắp ráp nhà máy",
      en: "Professional hand tools and power tools for industrial maintenance",
    },
    subCategories: [
      { id: "cat-05-sub-1", indexNumber: 1, name: { vi: "1. Cờ lê", en: "1. Wrenches & Spanners" } },
      { id: "cat-05-sub-2", indexNumber: 2, name: { vi: "2. Đầu khẩu (Tuýp)", en: "2. Socket Sets" } },
      { id: "cat-05-sub-3", indexNumber: 3, name: { vi: "3. Máy khoan điện", en: "3. Power Drills" } },
      { id: "cat-05-sub-4", indexNumber: 4, name: { vi: "4. Kìm công nghiệp", en: "4. Industrial Pliers" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Dongcheng", "Deli", "WORX"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Bosch", "Makita", "Milwaukee", "Stanley"],
      },
    },
  },
  {
    id: "cat-06",
    code: "06",
    iconName: "Disc",
    name: { vi: "Dao cụ & Đá mài", en: "Cutting Tools & Abrasives" },
    description: {
      vi: "Mũi khoan, dao phay CNC, mảnh tiện và đá mài cơ khí chính xác",
      en: "CNC drill bits, end mills, carbide inserts, and grinding wheels",
    },
    subCategories: [
      { id: "cat-06-sub-1", indexNumber: 1, name: { vi: "1. Mũi khoan", en: "1. Drill Bits" } },
      { id: "cat-06-sub-2", indexNumber: 2, name: { vi: "2. Dao phay", en: "2. Milling Cutters & End Mills" } },
      { id: "cat-06-sub-3", indexNumber: 3, name: { vi: "3. Đá mài", en: "3. Grinding & Abrasive Wheels" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["ZCC-CT", "Harbin Measuring & Cutting"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Sandvik", "Kennametal", "OSG"],
      },
    },
  },
  {
    id: "cat-07",
    code: "07",
    iconName: "Activity",
    name: { vi: "Thiết bị đo kiểm", en: "Test & Measurement" },
    description: {
      vi: "Thiết bị đo điện, máy hiện sóng và camera nhiệt kiểm tra an toàn thiết bị",
      en: "Multimeters, oscilloscopes, and thermal imagers for QA/QC & maintenance",
    },
    subCategories: [
      { id: "cat-07-sub-1", indexNumber: 1, name: { vi: "1. Đồng hồ vạn năng", en: "1. Digital Multimeters" } },
      { id: "cat-07-sub-2", indexNumber: 2, name: { vi: "2. Máy hiện sóng", en: "2. Oscilloscopes" } },
      { id: "cat-07-sub-3", indexNumber: 3, name: { vi: "3. Camera nhiệt", en: "3. Thermal Imaging Cameras" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["UNI-T", "VICTOR"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Fluke", "Keysight", "Hioki", "Tektronix"],
      },
    },
  },
  {
    id: "cat-08",
    code: "08",
    iconName: "Layers",
    name: { vi: "Linh kiện lắp xiết", en: "Fasteners & Fixings" },
    description: {
      vi: "Bu lông, ốc vít, đai ốc và đinh tán tiêu chuẩn DIN/ISO/JIS cho công nghiệp",
      en: "Standard DIN/ISO bolts, screws, nuts, and industrial rivets",
    },
    subCategories: [
      { id: "cat-08-sub-1", indexNumber: 1, name: { vi: "1. Ốc vít & Bu lông", en: "1. Screws & Bolts" } },
      { id: "cat-08-sub-2", indexNumber: 2, name: { vi: "2. Đai ốc (Ê-cu)", en: "2. Industrial Nuts" } },
      { id: "cat-08-sub-3", indexNumber: 3, name: { vi: "3. Đinh tán (Rivet)", en: "3. Rivets" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Gem-Year", "Tongming"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Bossard", "Wurth"],
      },
    },
  },
  {
    id: "cat-09",
    code: "09",
    iconName: "Droplet",
    name: { vi: "Vật tư tiêu hao công nghiệp", en: "Industrial Consumables" },
    description: {
      vi: "Băng keo kỹ thuật, keo dán công nghiệp, keo khóa ren và mỡ bôi trơn",
      en: "Industrial tapes, structural adhesives, threadlockers & specialty lubricants",
    },
    subCategories: [
      { id: "cat-09-sub-1", indexNumber: 1, name: { vi: "1. Băng keo công nghiệp", en: "1. Industrial Tapes" } },
      { id: "cat-09-sub-2", indexNumber: 2, name: { vi: "2. Keo dán công nghiệp", en: "2. Industrial Adhesives" } },
      { id: "cat-09-sub-3", indexNumber: 3, name: { vi: "3. Dầu mỡ bôi trơn", en: "3. Industrial Lubricants" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Huitian", "Kangda"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["3M", "Henkel", "Loctite", "MOLYKOTE"],
      },
    },
  },
  {
    id: "cat-10",
    code: "10",
    iconName: "ShieldCheck",
    name: { vi: "Bảo hộ lao động & An toàn", en: "PPE & Safety Equipment" },
    description: {
      vi: "Trang thiết bị bảo hộ cá nhân, mũ, giày và găng tay bảo hộ chuẩn nhà máy",
      en: "Personal protective equipment, safety helmets, footwear, and protective gloves",
    },
    subCategories: [
      { id: "cat-10-sub-1", indexNumber: 1, name: { vi: "1. Mũ bảo hộ", en: "1. Safety Helmets" } },
      { id: "cat-10-sub-2", indexNumber: 2, name: { vi: "2. Giày bảo hộ", en: "2. Safety Shoes" } },
      { id: "cat-10-sub-3", indexNumber: 3, name: { vi: "3. Găng tay bảo hộ", en: "3. Protective Gloves" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Xingyu", "Delta Plus"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Honeywell", "3M", "MSA", "Ansell"],
      },
    },
  },
  {
    id: "cat-11",
    code: "11",
    iconName: "FlaskConical",
    name: { vi: "Hóa chất công nghiệp", en: "Industrial Chemicals" },
    description: {
      vi: "Hóa chất tẩy rửa mạch/cơ khí, chất chống gỉ sét và cồn công nghiệp",
      en: "Industrial cleaners, degreasers, rust preventives & technical alcohol",
    },
    subCategories: [
      { id: "cat-11-sub-1", indexNumber: 1, name: { vi: "1. Chất tẩy rửa", en: "1. Industrial Cleaners" } },
      { id: "cat-11-sub-2", indexNumber: 2, name: { vi: "2. Chất chống gỉ", en: "2. Anti-Rust Agents" } },
      { id: "cat-11-sub-3", indexNumber: 3, name: { vi: "3. Cồn công nghiệp", en: "3. Industrial Alcohol" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Bluestar", "Huitian"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["WD-40", "CRC", "Dow"],
      },
    },
  },
  {
    id: "cat-12",
    code: "12",
    iconName: "Package",
    name: { vi: "Đóng gói & Logistics", en: "Packaging & Logistics" },
    description: {
      vi: "Vật tư đóng gói xuất khẩu, băng keo đóng thùng, pallet và màng PE quấn hàng",
      en: "Packaging tapes, pallets, stretch film, and strapping solutions",
    },
    subCategories: [
      { id: "cat-12-sub-1", indexNumber: 1, name: { vi: "1. Băng keo đóng gói", en: "1. Packaging Tapes" } },
      { id: "cat-12-sub-2", indexNumber: 2, name: { vi: "2. Pallet kho vận", en: "2. Industrial Pallets" } },
      { id: "cat-12-sub-3", indexNumber: 3, name: { vi: "3. Màng PE quấn hàng", en: "3. Stretch Film" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Yongguan", "Shuangxing"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Signode"],
      },
    },
  },
  {
    id: "cat-13",
    code: "13",
    iconName: "Truck",
    name: { vi: "Kho bãi & Bốc xếp", en: "Warehousing & Handling" },
    description: {
      vi: "Xe nâng hàng, hệ thống kệ chứa hàng tải nặng và xe đẩy tay nhà xưởng",
      en: "Forklifts, warehouse racking systems, and industrial hand trolleys",
    },
    subCategories: [
      { id: "cat-13-sub-1", indexNumber: 1, name: { vi: "1. Xe nâng", en: "1. Forklifts & Stackers" } },
      { id: "cat-13-sub-2", indexNumber: 2, name: { vi: "2. Kệ kho hàng", en: "2. Warehouse Racking" } },
      { id: "cat-13-sub-3", indexNumber: 3, name: { vi: "3. Xe đẩy tay", en: "3. Hand Trucks & Trolleys" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Noblelift", "Hangcha", "Heli"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Toyota", "Jungheinrich", "Crown"],
      },
    },
  },
  {
    id: "cat-14",
    code: "14",
    iconName: "Cable",
    name: { vi: "Dây và Cáp điện", en: "Wires & Cables" },
    description: {
      vi: "Cáp nguồn công nghiệp, cáp điều khiển chống nhiễu và cáp xích chịu uốn cao",
      en: "Power cables, shielded control cables, and flexible drag chain cables",
    },
    subCategories: [
      { id: "cat-14-sub-1", indexNumber: 1, name: { vi: "1. Cáp điện công nghiệp", en: "1. Industrial Power Cables" } },
      { id: "cat-14-sub-2", indexNumber: 2, name: { vi: "2. Cáp xích (Drag Chain)", en: "2. Drag Chain Cables" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Far East", "Shangshang", "Baosheng"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Prysmian", "LAPP", "HELUKABEL"],
      },
    },
  },
  {
    id: "cat-15",
    code: "15",
    iconName: "Lightbulb",
    name: { vi: "Chiếu sáng công nghiệp", en: "Industrial Lighting" },
    description: {
      vi: "Đèn LED nhà xưởng công suất cao và đèn chống cháy nổ tiêu chuẩn an toàn",
      en: "High-bay LED industrial lights and explosion-proof lighting fixtures",
    },
    subCategories: [
      { id: "cat-15-sub-1", indexNumber: 1, name: { vi: "1. Đèn LED nhà xưởng", en: "1. LED High-Bay Lights" } },
      { id: "cat-15-sub-2", indexNumber: 2, name: { vi: "2. Đèn chống cháy nổ", en: "2. Explosion-Proof Lights" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["FSL", "NVC", "Opple"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Philips", "Osram"],
      },
    },
  },
  {
    id: "cat-16",
    code: "16",
    iconName: "Wind",
    name: { vi: "Hệ thống HVAC", en: "HVAC & Ventilation" },
    description: {
      vi: "Quạt công nghiệp, điều hòa trung tâm và bộ lọc khí phòng sạch nhà máy",
      en: "Industrial ventilation fans, air conditioning systems, and air filters",
    },
    subCategories: [
      { id: "cat-16-sub-1", indexNumber: 1, name: { vi: "1. Quạt gió công nghiệp", en: "1. Industrial Fans" } },
      { id: "cat-16-sub-2", indexNumber: 2, name: { vi: "2. Điều hòa công nghiệp", en: "2. Industrial Air Conditioners" } },
      { id: "cat-16-sub-3", indexNumber: 3, name: { vi: "3. Bộ lọc khí (Filter)", en: "3. Air Filters" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Gree", "Midea"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Daikin", "Carrier"],
      },
    },
  },
  {
    id: "cat-17",
    code: "17",
    iconName: "Droplets",
    name: { vi: "Bơm, Van & Ống", en: "Pumps, Valves & Piping" },
    description: {
      vi: "Máy bơm công nghiệp, van điều khiển và hệ thống ống nhựa PVC/UPVC",
      en: "Industrial water pumps, control valves, and PVC piping systems",
    },
    subCategories: [
      { id: "cat-17-sub-1", indexNumber: 1, name: { vi: "1. Máy bơm nước", en: "1. Industrial Water Pumps" } },
      { id: "cat-17-sub-2", indexNumber: 2, name: { vi: "2. Van công nghiệp", en: "2. Industrial Valves" } },
      { id: "cat-17-sub-3", indexNumber: 3, name: { vi: "3. Ống nhựa PVC", en: "3. PVC Pipes & Fittings" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["CNP", "LEO"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Grundfos", "KSB"],
      },
    },
  },
  {
    id: "cat-18",
    code: "18",
    iconName: "Building2",
    name: { vi: "Văn phòng & Hậu cần", en: "Office & Facility Supplies" },
    description: {
      vi: "Vật tư vệ sinh nhà xưởng, khăn lau phòng sạch và văn phòng phẩm công nghiệp",
      en: "Industrial cleaning supplies, wipers, and factory office stationery",
    },
    subCategories: [
      { id: "cat-18-sub-1", indexNumber: 1, name: { vi: "1. Đồ dùng vệ sinh", en: "1. Cleaning Supplies" } },
      { id: "cat-18-sub-2", indexNumber: 2, name: { vi: "2. Văn phòng phẩm", en: "2. Office Stationery" } },
    ],
    brandGroups: {
      china: {
        origin: "china",
        label: { vi: "1. Thương hiệu Trung Quốc", en: "1. China Brands" },
        brands: ["Deli", "M&G"],
      },
      international: {
        origin: "international",
        label: { vi: "2. Thương hiệu Quốc Tế", en: "2. International Brands" },
        brands: ["Kimberly-Clark"],
      },
    },
  },
];

// Tự động khởi tạo danh mục sản phẩm đầy đủ cho toàn bộ 18 nhóm ngành x Danh mục Cấp 2 x Thương hiệu Cấp 3 & 4
// Đảm bảo không để giá sản phẩm (chỉ hiển thị trạng thái B2B RFQ) và hỗ trợ đầy đủ Tiếng Việt / Tiếng Anh
export const MOCK_PRODUCTS: ProductItem[] = CATEGORIES.flatMap((cat) =>
  cat.subCategories.flatMap((sub) => {
    const cleanSubVi = sub.name.vi.replace(/^\d+\.\s*/, "");
    const cleanSubEn = sub.name.en.replace(/^\d+\.\s*/, "");

    const chinaItems: ProductItem[] = cat.brandGroups.china.brands.map(
      (brand, idx) => ({
        id: `${sub.id}-cn-${idx}`,
        partNumber: `VZA-${cat.code}${sub.indexNumber}-CN${idx + 1}`,
        categoryId: cat.id,
        subCategoryId: sub.id,
        subCategoryLabel: sub.name,
        brandOrigin: "china",
        brandOriginLabel: {
          vi: "1. Thương hiệu Trung Quốc",
          en: "1. China Brand",
        },
        brand,
        badge: "OEM / Factory Direct",
        name: {
          vi: `${cleanSubVi} Chính Hãng ${brand}`,
          en: `${brand} Industrial${cleanSubEn}`,
        },
        highlight: {
          vi: `Phân phối chính hãng ${brand} • Nhập khẩu trực tiếp • Đầy đủ chứng từ CO/CQ & Hóa đơn VAT`,
          en: `Authorized ${brand} Industrial Supply • Direct Factory Import • Full CO/CQ & VAT`,
        },
        specs: [
          `Category: ${cat.name.en} (${cat.name.vi})`,
          `Product Line: ${cleanSubEn} /${cleanSubVi}`,
          `Brand Origin: China Tier-1 Brand (${brand})`,
          `Standard: Industrial B2B Grade / ISO 9001`,
        ],
        stockStatus: {
          vi: "Sẵn kho / Đặt hàng theo BOM",
          en: "In Stock / BOM Order",
        },
        priceLabel: {
          vi: "Liên hệ báo giá B2B",
          en: "Contact for B2B Quote",
        },
      })
    );

    const intlItems: ProductItem[] = cat.brandGroups.international.brands.map(
      (brand, idx) => ({
        id: `${sub.id}-intl-${idx}`,
        partNumber: `VZA-${cat.code}${sub.indexNumber}-GL${idx + 1}`,
        categoryId: cat.id,
        subCategoryId: sub.id,
        subCategoryLabel: sub.name,
        brandOrigin: "international",
        brandOriginLabel: {
          vi: "2. Thương hiệu Quốc Tế",
          en: "2. International Brand",
        },
        brand,
        badge: "Global Brand",
        name: {
          vi: `${cleanSubVi} Chính Hãng ${brand}`,
          en: `${brand} Enterprise${cleanSubEn}`,
        },
        highlight: {
          vi: `Thương hiệu Quốc Tế ${brand} • Tiêu chuẩn G7/Châu Âu/Nhật Bản • Bảo hành chính hãng`,
          en: `Global Brand ${brand} • International Industrial Standard • Official Warranty`,
        },
        specs: [
          `Category: ${cat.name.en} (${cat.name.vi})`,
          `Product Line: ${cleanSubEn} /${cleanSubVi}`,
          `Brand Origin: International Brand (${brand})`,
          `Standard: Global IEC / DIN / JIS Certified`,
        ],
        stockStatus: {
          vi: "Cung ứng theo dự án",
          en: "Project & MRO Supply",
        },
        priceLabel: {
          vi: "Liên hệ báo giá B2B",
          en: "Contact for B2B Quote",
        },
      })
    );

    return [...chinaItems, ...intlItems];
  })
);