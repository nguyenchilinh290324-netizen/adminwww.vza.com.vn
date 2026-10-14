export type Lang = "vi" | "en";

export interface SubCategory {
  id: string;
  name: Record<Lang, string>;
  code: string;
}

export interface CategoryGroup {
  id: string;
  iconName: string;
  name: Record<Lang, string>;
  description: Record<Lang, string>;
  subCategories: SubCategory[];
}

export interface ProductItem {
  id: string;
  partNumber: string;
  brand: string;
  categoryId: string;
  subCategoryId: string;
  name: Record<Lang, string>;
  subCategoryLabel: Record<Lang, string>;
  specs: string[];
  highlight: Record<Lang, string>;
  priceLabel: Record<Lang, string>;
  stockStatus: Record<Lang, string>;
  badge?: string;
}

export const CATEGORIES: CategoryGroup[] = [
  {
    id: "servers",
    iconName: "Server",
    name: { vi: "Máy chủ (Server)", en: "Enterprise Servers" },
    description: {
      vi: "Giải pháp máy chủ doanh nghiệp, AI huấn luyện mô hình lớn, ảo hóa và điện toán biên",
      en: "Enterprise computing, AI training, virtualization & edge servers",
    },
    subCategories: [
      { id: "tower-server", code: "TSRV", name: { vi: "Máy chủ dạng tháp", en: "Tower Server" } },
      { id: "rack-server", code: "RSRV", name: { vi: "Máy chủ lắp Rack", en: "Rack Server" } },
      { id: "gpu-server", code: "GSRV", name: { vi: "Máy chủ GPU / AI", en: "GPU Server" } },
      { id: "modular-server", code: "MSRV", name: { vi: "Máy chủ Mô-đun", en: "Modular Server" } },
      { id: "edge-server", code: "ESRV", name: { vi: "Máy chủ biên (Edge)", en: "Edge Server" } },
    ],
  },
  {
    id: "workstations",
    iconName: "Cpu",
    name: { vi: "Máy trạm (Workstation)", en: "Workstations" },
    description: {
      vi: "Hiệu năng đồ họa CAD/3D, BIM, dựng phim 8K và mô phỏng kỹ thuật chuyên sâu",
      en: "Professional CAD/3D rendering, simulation & mobile workstations",
    },
    subCategories: [
      { id: "tower-ws", code: "TWS", name: { vi: "Máy trạm dạng tháp", en: "Tower Workstation" } },
      { id: "mobile-ws", code: "MWS", name: { vi: "Máy trạm di động", en: "Mobile Workstation" } },
      { id: "rack-ws", code: "RWS", name: { vi: "Máy trạm lắp Rack", en: "Rack Workstation" } },
    ],
  },
  {
    id: "networking",
    iconName: "Network",
    name: { vi: "Thiết bị mạng", en: "Network Equipment" },
    description: {
      vi: "Hạ tầng chuyển mạch Core/Access, định tuyến và kiểm soát an ninh băng thông doanh nghiệp",
      en: "Core/Access switches, enterprise routers & network behavior management",
    },
    subCategories: [
      { id: "switches", code: "SW", name: { vi: "Bộ chuyển mạch Switch", en: "Enterprise Switches" } },
      { id: "behavior-mgmt", code: "NBM", name: { vi: "Quản lý hành vi mạng", en: "Internet Access Audit / AC" } },
      { id: "routers", code: "RT", name: { vi: "Bộ định tuyến Router", en: "Enterprise Routers" } },
    ],
  },
  {
    id: "components",
    iconName: "HardDrive",
    name: { vi: "Linh kiện máy chủ", en: "Server Components" },
    description: {
      vi: "Bộ nhớ RAM ECC RDIMM và ổ cứng SSD/HDD chuẩn Enterprise hoạt động bền bỉ 24/7",
      en: "ECC RDIMM memory & 24/7 enterprise NVMe/SAS/SATA storage drives",
    },
    subCategories: [
      { id: "server-memory", code: "MEM", name: { vi: "Bộ nhớ RAM Server", en: "Server Memory (ECC)" } },
      { id: "server-storage", code: "STO", name: { vi: "Thiết bị lưu trữ (SSD/HDD)", en: "Enterprise Storage" } },
    ],
  },
  {
    id: "infrastructure",
    iconName: "ShieldCheck",
    name: { vi: "Hạ tầng Data Center", en: "DC Infrastructure" },
    description: {
      vi: "Hệ thống làm mát chính xác, lưu điện UPS công nghiệp và tủ Rack tiêu chuẩn phòng máy",
      en: "Precision cooling, online UPS power systems & standard server racks",
    },
    subCategories: [
      { id: "precision-cooling", code: "PAC", name: { vi: "Điều hòa chính xác", en: "Precision Cooling" } },
      { id: "ups-power", code: "UPS", name: { vi: "Bộ lưu điện UPS", en: "UPS Power Supply" } },
      { id: "server-racks", code: "RCK", name: { vi: "Tủ Rack / Tủ mạng", en: "Server Racks & Cabinets" } },
    ],
  },
];

export const MOCK_PRODUCTS: ProductItem[] = [
  {
    id: "srv-rack-r760",
    partNumber: "VZA-R760-2U",
    brand: "Dell PowerEdge / Inspur",
    categoryId: "servers",
    subCategoryId: "rack-server",
    name: {
      vi: "Máy chủ Rack 2U Dual Intel Xeon Scalable Gen 4/5",
      en: "2U Dual-Socket Rack Server (Intel Xeon Gen 4/5)",
    },
    subCategoryLabel: { vi: "Máy chủ lắp Rack", en: "Rack Server" },
    specs: [
      "2x Intel Xeon Gold 6430 (32C/64T)",
      "128GB DDR5-4800 ECC RDIMM (Up to 8TB)",
      "12x 3.5 inch or 24x 2.5 inch NVMe/SAS Hot-Swap",
      "RAID PERC H755 8GB NV + Redundant 1100W PSU",
    ],
    highlight: {
      vi: "Tối ưu cho Ảo hóa VMware, ERP, Cơ sở dữ liệu lớn",
      en: "Ideal for VMware Virtualization, ERP & Core Databases",
    },
    priceLabel: { vi: "Báo giá theo cấu hình (CTO)", en: "Custom CTO Quote" },
    stockStatus: { vi: "Sẵn hàng kho HN/HCM", en: "In Stock" },
    badge: "BEST SELLER",
  },
  {
    id: "srv-gpu-ai800",
    partNumber: "VZA-GPU-4U8X",
    brand: "Inspur / Supermicro",
    categoryId: "servers",
    subCategoryId: "gpu-server",
    name: {
      vi: "Máy chủ AI GPU 4U Hỗ trợ 8x NVIDIA H100 / L40S / RTX 4090",
      en: "4U 8x GPU AI Training & LLM Inference Server",
    },
    subCategoryLabel: { vi: "Máy chủ GPU / AI", en: "GPU Server" },
    specs: [
      "Dual AMD EPYC 9654 / Intel Xeon Platinum",
      "Support 8x Double-Width PCIe 5.0 x16 GPUs",
      "512GB DDR5 ECC + 8x 3.84TB NVMe U.3 SSD",
      "4x 3000W Titanium Redundant Power Supply",
    ],
    highlight: {
      vi: "Huấn luyện LLM, Deep Learning, Thị giác máy tính",
      en: "Built for LLM Training, Deep Learning & HPC",
    },
    priceLabel: { vi: "Liên hệ Dự án AI", en: "Project RFQ" },
    stockStatus: { vi: "Đặt hàng 7-10 ngày", en: "Lead time 7-10 days" },
    badge: "AI FLAGSHIP",
  },
  {
    id: "srv-tower-t550",
    partNumber: "VZA-T550-TW",
    brand: "Dell PowerEdge / Lenovo",
    categoryId: "servers",
    subCategoryId: "tower-server",
    name: {
      vi: "Máy chủ dạng tháp Tower 5U Dual Socket Vận hành êm ái",
      en: "5U Dual-Socket Quiet Enterprise Tower Server",
    },
    subCategoryLabel: { vi: "Máy chủ dạng tháp", en: "Tower Server" },
    specs: [
      "Intel Xeon Silver 4410Y (12C/24T, 2.0GHz)",
      "64GB DDR5 ECC RDIMM + 8x 3.5 inch SAS/SATA Bays",
      "Độ ồn thấp đặt trực tiếp tại văn phòng SME/Chi nhánh",
      "Dual 800W Hot-Plug Power Supply",
    ],
    highlight: {
      vi: "Phù hợp văn phòng vừa & nhỏ chưa có phòng Server riêng",
      en: "Low-noise design for branch offices & SMEs",
    },
    priceLabel: { vi: "Báo giá giải pháp CTO", en: "CTO Solution Quote" },
    stockStatus: { vi: "Sẵn hàng", en: "In Stock" },
  },
  {
    id: "srv-modular-m9000",
    partNumber: "VZA-MOD-4U4N",
    brand: "HPE / H3C / Inspur",
    categoryId: "servers",
    subCategoryId: "modular-server",
    name: {
      vi: "Máy chủ Mô-đun đa Node (2U 4-Node / Blade Chassis)",
      en: "2U 4-Node High-Density Modular Server System",
    },
    subCategoryLabel: { vi: "Máy chủ Mô-đun", en: "Modular Server" },
    specs: [
      "4 Independent Compute Nodes in 2U Chassis",
      "Up to 8x Xeon Scalable CPUs total per 2U",
      "Shared High-Efficiency Cooling & 2200W Platinum PSU",
      "Ideal for Hyper-Converged Infrastructure (HCI / vSAN)",
    ],
    highlight: {
      vi: "Mật độ tính toán gấp 4 lần, tối ưu diện tích tủ Rack",
      en: "4x compute density for HCI & Cloud Data Centers",
    },
    priceLabel: { vi: "Báo giá dự án", en: "Request Quote" },
    stockStatus: { vi: "Hàng dự án", en: "CTO Available" },
  },
  {
    id: "srv-edge-e300",
    partNumber: "VZA-EDGE-1U",
    brand: "Advantech / Dell / Inspur",
    categoryId: "servers",
    subCategoryId: "edge-server",
    name: {
      vi: "Máy chủ Biên (Edge Server) Chịu nhiệt & Chống bụi nhà máy",
      en: "Rugged Short-Depth Industrial Edge AI Server",
    },
    subCategoryLabel: { vi: "Máy chủ biên (Edge)", en: "Edge Server" },
    specs: [
      "Short-depth 400mm chassis for Factory & Telecom Cabinets",
      "Operating Temp: -5°C to 55°C | Dust-proof Filter",
      "Support 2x NVIDIA L4 Tensor Core GPU for Factory AI Vision",
      "6x GbE + 2x 10GbE SFP+ Industrial Ports",
    ],
    highlight: {
      vi: "Lắp đặt trực tiếp tại xưởng sản xuất SMT, trạm 5G, IoT",
      en: "Designed for Smart Factory AOI, 5G & IIoT Edge",
    },
    priceLabel: { vi: "Báo giá nhà máy / SI", en: "Factory / SI Quote" },
    stockStatus: { vi: "Sẵn hàng", en: "In Stock" },
  },
  {
    id: "ws-tower-t7960",
    partNumber: "VZA-WS-T7960",
    brand: "Dell Precision / HP Z-Series",
    categoryId: "workstations",
    subCategoryId: "tower-ws",
    name: {
      vi: "Máy trạm Tower Xeon W9 + Dual NVIDIA RTX 6000 Ada",
      en: "Flagship Tower Workstation (Xeon W9 + Dual RTX 6000 Ada)",
    },
    subCategoryLabel: { vi: "Máy trạm dạng tháp", en: "Tower Workstation" },
    specs: [
      "Intel Xeon w9-3495X (56 Cores, up to 4.8GHz)",
      "128GB DDR5 ECC + 2TB PCIe Gen4 NVMe M.2 SSD",
      "NVIDIA RTX 4000 / 5000 / 6000 Ada Generation",
      "ISV Certified: SolidWorks, AutoCAD, Revit, Maya, ANSYS",
    ],
    highlight: {
      vi: "Chứng chỉ ISV cho Kỹ sư Cơ khí, Khuôn mẫu, Kiến trúc & AI",
      en: "ISV certified for Mold CAD/CAM, CAE Simulation & 3D Render",
    },
    priceLabel: { vi: "Báo giá theo cấu hình GPU", en: "GPU Config Quote" },
    stockStatus: { vi: "Sẵn hàng", en: "In Stock" },
    badge: "ISV CERTIFIED",
  },
  {
    id: "ws-mobile-m7680",
    partNumber: "VZA-MWS-16P",
    brand: "Dell Precision / ThinkPad P-Series",
    categoryId: "workstations",
    subCategoryId: "mobile-ws",
    name: {
      vi: "Máy trạm Di động 16 inch 4K OLED Core i9 HX + RTX 3500 Ada",
      en: "16 inch 4K OLED Mobile Workstation (Core i9 HX + RTX Ada)",
    },
    subCategoryLabel: { vi: "Máy trạm di động", en: "Mobile Workstation" },
    specs: [
      "Intel Core i9-14900HX vPro (24 Cores)",
      "64GB DDR5-5600MHz + 2TB NVMe Gen4 RAID 0/1",
      "NVIDIA RTX 3500 Ada 12GB GDDR6 ECC",
      "MIL-STD-810H Military Grade Durability",
    ],
    highlight: {
      vi: "Trạm làm việc di động cho Kỹ sư công trường & Thiết kế R&D",
      en: "Desktop-class CAD/3D power for mobile R&D engineers",
    },
    priceLabel: { vi: "Báo giá doanh nghiệp", en: "Corporate Quote" },
    stockStatus: { vi: "Sẵn hàng", en: "In Stock" },
  },
  {
    id: "ws-rack-r7960",
    partNumber: "VZA-RWS-2U",
    brand: "Dell Precision / HP ZCentral",
    categoryId: "workstations",
    subCategoryId: "rack-ws",
    name: {
      vi: "Máy trạm lắp Rack 2U Truy cập từ xa bảo mật dữ liệu R&D",
      en: "2U Rack Workstation for Centralized Secure R&D",
    },
    subCategoryLabel: { vi: "Máy trạm lắp Rack", en: "Rack Workstation" },
    specs: [
      "1:1 Remote Workstation access via Teradici PCoIP / Anyware",
      "Centralized in Data Center Rack for CAD IP Security",
      "Support up to 2x High-End NVIDIA RTX Professional GPUs",
      "Dual Redundant Power + iDRAC9 Enterprise Remote Mgmt",
    ],
    highlight: {
      vi: "Bảo mật tuyệt đối bản vẽ thiết kế trong phòng Server",
      en: "Keep sensitive CAD IP locked safely in the server room",
    },
    priceLabel: { vi: "Báo giá giải pháp R&D", en: "R&D Solution Quote" },
    stockStatus: { vi: "Hàng đặt CTO", en: "CTO Available" },
  },
  {
    id: "net-sw-48p10g",
    partNumber: "VZA-SW-S5560X",
    brand: "Cisco / H3C / Ruijie",
    categoryId: "networking",
    subCategoryId: "switches",
    name: {
      vi: "Switch Layer 3 48-Port Gigabit PoE+ & 4x 10G SFP+ Uplink",
      en: "Layer 3 48-Port GbE PoE+ Switch with 4x 10G SFP+ Uplinks",
    },
    subCategoryLabel: { vi: "Bộ chuyển mạch Switch", en: "Enterprise Switches" },
    specs: [
      "48x 10/100/1000Base-T PoE+ (740W Budget) + 4x 10G SFP+",
      "Switching Capacity: 176 Gbps | Forwarding: 130.95 Mpps",
      "Support VLAN, OSPF, BGP, VRRP, IRF Stacking",
      "Dual Modular Power Supply Support for Core/Distribution",
    ],
    highlight: {
      vi: "Chuyển mạch tốc độ cao cho Tòa nhà, Nhà máy & Phòng Server",
      en: "High-resiliency switching for Campus, Factory & Data Center",
    },
    priceLabel: { vi: "Báo giá đại lý / SI", en: "SI / Dealer Quote" },
    stockStatus: { vi: "Sẵn hàng SLL", en: "In Stock" },
    badge: "ENTERPRISE",
  },
  {
    id: "net-nbm-ac1000",
    partNumber: "VZA-AC-2000G",
    brand: "Sangfor / Ruijie / H3C",
    categoryId: "networking",
    subCategoryId: "behavior-mgmt",
    name: {
      vi: "Thiết bị Quản lý Hành vi Mạng, Kiểm soát Băng thông & Tường lửa",
      en: "Enterprise Internet Access Audit & Bandwidth Management Gateway",
    },
    subCategoryLabel: {
      vi: "Quản lý hành vi mạng",
      en: "Internet Access Audit",
    },
    specs: [
      "Quản lý 500 - 2.000 User đồng thời | 8x GbE + 2x 10G SFP+",
      "Nhận diện >3.000 ứng dụng, ưu tiên băng thông ERP/Zoom/Teams",
      "Chặn tải file trái phép, lọc web, nhật ký truy cập chuẩn an ninh",
      "Tích hợp VPN IPSec/SSL kết nối chi nhánh & nhà máy",
    ],
    highlight: {
      vi: "Tối ưu đường truyền doanh nghiệp & Chống rò rỉ dữ liệu nội bộ",
      en: "Application QoS, bandwidth control & enterprise data audit",
    },
    priceLabel: { vi: "Báo giá thiết bị an ninh mạng", en: "Security Gateway Quote" },
    stockStatus: { vi: "Sẵn hàng", en: "In Stock" },
  },
  {
    id: "net-rt-msr3620",
    partNumber: "VZA-RT-G4300",
    brand: "Cisco / Huawei / H3C",
    categoryId: "networking",
    subCategoryId: "routers",
    name: {
      vi: "Router Doanh nghiệp Multi-WAN Cân bằng tải & SD-WAN",
      en: "Enterprise Multi-WAN Core Router with SD-WAN & VPN",
    },
    subCategoryLabel: { vi: "Bộ định tuyến Router", en: "Enterprise Routers" },
    specs: [
      "Throughput NAT lên tới 5 Gbps | Hỗ trợ gộp nhiều đường truyền",
      "4x WAN/LAN SFP+ 10G + 8x Gigabit Ethernet RJ45",
      "Hardware Encryption cho 1.000 hầm IPSec VPN",
      "Chuyển mạch dự phòng Failover tự động < 1 giây",
    ],
    highlight: {
      vi: "Đảm bảo mạng doanh nghiệp 100% không gián đoạn",
      en: "Zero-downtime multi-ISP load balancing & branch VPN",
    },
    priceLabel: { vi: "Báo giá hệ thống định tuyến", en: "Router System Quote" },
    stockStatus: { vi: "Sẵn hàng", en: "In Stock" },
  },
  {
    id: "cmp-mem-ddr5-64g",
    partNumber: "VZA-RAM-64GD5",
    brand: "Samsung / SK Hynix / Micron",
    categoryId: "components",
    subCategoryId: "server-memory",
    name: {
      vi: "RAM Server 64GB DDR5-4800/5600MHz ECC RDIMM Chính hãng",
      en: "64GB DDR5-4800/5600MHz ECC RDIMM Server Memory Module",
    },
    subCategoryLabel: { vi: "Bộ nhớ RAM Server", en: "Server Memory" },
    specs: [
      "Dung lượng: 64GB (2Rx4 PC5-4800B-R / PC5-5600B-R)",
      "Công nghệ tự sửa lỗi On-Die + Side-Band ECC chuẩn Server",
      "Tương thích 100%: Dell PowerEdge, HPE, Lenovo, Inspur, Supermicro",
      "Cũng có sẵn bản DDR4 32GB/64GB 3200AA ECC RDIMM",
    ],
    highlight: {
      vi: "Bảo hành 36 tháng 1 đổi 1 — Sẵn kho số lượng lớn nâng cấp Server",
      en: "OEM Server grade, 100% compatibility, 3-Year Replacement Warranty",
    },
    priceLabel: { vi: "Báo giá theo số lượng BOM", en: "BOM Volume Quote" },
    stockStatus: { vi: "Sẵn kho >200 thanh", en: "200+ Units In Stock" },
    badge: "HOT DEAL",
  },
  {
    id: "cmp-sto-nvme-384t",
    partNumber: "VZA-SSD-PM9A3-3T8",
    brand: "Samsung / Intel D7 / Seagate Exos",
    categoryId: "components",
    subCategoryId: "server-storage",
    name: {
      vi: "Ổ cứng SSD Enterprise 3.84TB NVMe U.2 / SAS 12Gb/s & HDD 16TB",
      en: "3.84TB Enterprise NVMe U.2 SSD & 16TB SAS 12Gb/s HDD",
    },
    subCategoryLabel: {
      vi: "Thiết bị lưu trữ (SSD/HDD)",
      en: "Enterprise Storage",
    },
    specs: [
      "Read: 6,900 MB/s | Write: 4,100 MB/s | 1,000K IOPS",
      "Power Loss Protection (PLP) chống mất dữ liệu khi sập nguồn",
      "Độ bền DWPD chuẩn Data Center vận hành liên tục 24/7/365",
      "Kèm khay Caddy tray 2.5 inch / 3.5 inch đúng chuẩn dòng máy chủ",
    ],
    highlight: {
      vi: "Có sẵn đầy đủ chuẩn SATA Enterprise, SAS 12G, NVMe U.2/U.3",
      en: "Includes Power Loss Protection & matching server hot-swap caddy",
    },
    priceLabel: { vi: "Báo giá số lượng lớn", en: "Volume RFQ Quote" },
    stockStatus: { vi: "Sẵn hàng kèm Caddy", en: "In Stock w/ Caddy" },
  },
  {
    id: "inf-pac-25kw",
    partNumber: "VZA-PAC-25KW",
    brand: "Vertiv Liebert / Schneider / Envicool",
    categoryId: "infrastructure",
    subCategoryId: "precision-cooling",
    name: {
      vi: "Điều hòa Chính xác Phòng Server (Kiểm soát Nhiệt độ ±0.5°C & Độ ẩm ±2%)",
      en: "Data Center Precision Air Conditioning (Constant Temp & Humidity)",
    },
    subCategoryLabel: {
      vi: "Điều hòa chính xác",
      en: "Precision Cooling",
    },
    specs: [
      "Dải công suất lạnh: 12.5kW / 25kW / 45kW / 60kW / 100kW",
      "Kiểm soát đồng thời Nhiệt độ (22±0.5°C) & Độ ẩm (50±2%RH)",
      "Thiết kế chạy liên tục 365 ngày/năm, kết nối BMS RS485/SNMP",
      "Tùy chọn Thổi sàn nâng Downflow, Thổi trên Upflow hoặc In-Row",
    ],
    highlight: {
      vi: "Khảo sát, thiết kế & lắp đặt trọn gói cho Phòng máy chủ / Data Center",
      en: "24/7/365 operation preventing condensation & ESD in server rooms",
    },
    priceLabel: { vi: "Khảo sát & Báo giá dự án", en: "Site Survey & Quote" },
    stockStatus: { vi: "Hỗ trợ kỹ thuật toàn quốc", en: "Turnkey Installation" },
    badge: "DATA CENTER",
  },
  {
    id: "inf-ups-20kva",
    partNumber: "VZA-UPS-ON20K",
    brand: "APC Schneider / Santak / Vertiv",
    categoryId: "infrastructure",
    subCategoryId: "ups-power",
    name: {
      vi: "Bộ lưu điện UPS Online Chuyển đổi kép (3kVA / 10kVA / 20kVA - 200kVA)",
      en: "Online Double-Conversion UPS System (Rackmount & Modular)",
    },
    subCategoryLabel: { vi: "Bộ lưu điện UPS", en: "UPS Power Supply" },
    specs: [
      "Online Double-Conversion: 0 ms transfer time",
      "Output Power Factor PF = 1.0 | 100% Pure Sine Wave",
      "Rackmount (2U/3U) or 3-Phase Industrial Tower with Battery Cabinet",
      "SNMP Network Card included for remote power monitoring",
    ],
    highlight: {
      vi: "Bảo vệ an toàn tuyệt đối cho cụm Server, Lưu trữ & Thiết bị sản xuất",
      en: "0ms transfer time protecting critical servers & storage arrays",
    },
    priceLabel: { vi: "Báo giá theo công suất kVA", en: "kVA Power Quote" },
    stockStatus: { vi: "Sẵn hàng đủ dải kVA", en: "All kVA In Stock" },
  },
  {
    id: "inf-rack-42u1000",
    partNumber: "VZA-RACK-42U10",
    brand: "VZA Precision / APC NetShelter",
    categoryId: "infrastructure",
    subCategoryId: "server-racks",
    name: {
      vi: "Tủ Rack Server Tiêu chuẩn 19-inch (20U / 27U / 36U / 42U Sâu D1000/D1200)",
      en: "42U Standard 19-Inch Server Rack Cabinet (W600/800 x D1000/1200mm)",
    },
    subCategoryLabel: { vi: "Tủ Rack / Tủ mạng", en: "Server Racks" },
    specs: [
      "Thép cán nguội SPCC dày 1.5mm - 2.0mm, sơn tĩnh điện chống gỉ",
      "Tải trọng tĩnh lên tới 1.200 kg - 1.500 kg (Chịu tải cụm Server nặng)",
      "Cửa lưới tổ ong thông thoáng 80% khí lạnh + Khay trượt, Quạt, PDU",
      "Đầy đủ kích thước: 20U, 27U, 36U, 42U, 47U (Sâu 800 / 1000 / 1100 / 1200mm)",
    ],
    highlight: {
      vi: "Gia công chuẩn xác, đồng bộ thanh nguồn PDU chống quá tải & quản lý cáp",
      en: "1500kg static load with perforated doors, cable management & rack PDU",
    },
    priceLabel: { vi: "Báo giá dự án phòng máy", en: "Data Center Room Quote" },
    stockStatus: { vi: "Sẵn kho giao ngay", en: "Ready to Ship" },
  },
];