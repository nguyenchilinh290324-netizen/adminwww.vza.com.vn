import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vza.com.vn"),
  title: {
    default: "VZA.COM.VN | Thiết Bị Công Nghiệp, Tự Động Hóa & Vật Tư MRO - Kim Minh Đài VN",
    template: "%s | VZA.COM.VN - Kim Minh Đài VN",
  },
  description:
    "Cung ứng B2B thiết bị điện công nghiệp, tự động hóa, khí nén, đo kiểm QINGMAI, RONGCE và trạm hàn YIHUA chính hãng. Đầy đủ CO/CQ, xuất hóa đơn VAT 100%, giao hàng toàn quốc.",
  keywords: [
    "Kim Minh Đài VN",
    "vật tư công nghiệp",
    "thiết bị đo nhiệt ẩm Qingmai",
    "máy đo chất lượng không khí RongCE",
    "trạm hàn Yihua",
    "tự động hóa công nghiệp",
  ],
  openGraph: {
    type: "website",
    images: ["/vza-logo-red.png"],
    locale: "vi_VN",
    url: "https://www.vza.com.vn",
    siteName: "VZA.COM.VN - Kim Minh Đài VN",
    title: "VZA.COM.VN | Thiết Bị Công Nghiệp, Đo Kiểm & Vật Tư MRO",
    description:
      "Phân phối chính hãng QINGMAI, RONGCE, YIHUA và 18 ngành hàng vật tư nhà máy MRO.",
  },
  alternates: {
    canonical: "https://www.vza.com.vn",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "CÔNG TY TNHH CÔNG NGHỆ KIM MINH ĐÀI VN",
    alternateName: "VZA.COM.VN",
    url: "https://www.vza.com.vn",
    taxID: "3603954971",
    email: "kimminhdai0101@gmail.com",
    telephone: "+84933935329",
  };

  return (
    <html lang="vi">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="antialiased selection:bg-sky-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}