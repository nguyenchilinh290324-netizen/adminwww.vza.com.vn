import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VZA.VN | Máy Chủ Server, Máy Trạm Workstation, Thiết Bị Mạng & Hạ Tầng Data Center",
  description:
    "Chuyên trang Thương mại điện tử B2B cung cấp Máy chủ (Tower, Rack, GPU, Modular, Edge), Máy trạm Workstation, Thiết bị mạng (Switch, Router, Quản lý hành vi mạng), Linh kiện Server (RAM ECC, SSD Enterprise) và Hạ tầng phòng máy (Điều hòa chính xác, UPS, Tủ Rack).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className="antialiased selection:bg-sky-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
