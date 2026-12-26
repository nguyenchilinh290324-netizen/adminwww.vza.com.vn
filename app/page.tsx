import { sql } from "@/lib/db";
import { HomeClient, HomeProduct } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

function parseImages(val: unknown): string[] {
  if (Array.isArray(val)) return val.filter(Boolean).map(String);
  if (typeof val === "string" && val.trim()) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed.filter(Boolean).map(String);
    } catch {
      return [val.trim()];
    }
  }
  return [];
}

export default async function HomePage() {
  const rows = await sql`
    SELECT id, slug, part_number, brand, name_vi, name_en,
           highlight_vi, image_url, images, stock_status, is_featured
    FROM products
    ORDER BY is_featured DESC, id DESC
  `;

  const products: HomeProduct[] = rows.map((r: Record<string, any>) => {
    const imgs = parseImages(r.images);
    const imgUrl = String(r.image_url || "").trim();
    return {
      id: Number(r.id),
      slug: String(r.slug || ""),
      part_number: String(r.part_number || ""),
      brand: String(r.brand || ""),
      name_vi: String(r.name_vi || ""),
      name_en: String(r.name_en || ""),
      highlight_vi: String(r.highlight_vi || ""),
      image_url: imgUrl || imgs[0] || "",
      images: imgs,
      stock_status: String(r.stock_status || "Sẵn hàng / Đặt hàng theo BOM"),
      is_featured: Boolean(r.is_featured),
    };
  });

  return <HomeClient products={products} />;
}