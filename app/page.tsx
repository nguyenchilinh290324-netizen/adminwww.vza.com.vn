import { sql } from "@/lib/db";
import { HomeClient, HomeProduct } from "@/components/HomeClient";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const rows = await sql`
    SELECT id, slug, part_number, brand, name_vi, name_en,
           highlight_vi, image_url, images, stock_status, is_featured
    FROM products
    ORDER BY is_featured DESC, id DESC
  `;

  const products: HomeProduct[] = rows.map((r: Record<string, any>) => ({
    id: Number(r.id),
    slug: String(r.slug || ""),
    part_number: String(r.part_number || ""),
    brand: String(r.brand || ""),
    name_vi: String(r.name_vi || ""),
    name_en: String(r.name_en || ""),
    highlight_vi: String(r.highlight_vi || ""),
    image_url: String(r.image_url || ""),
    images: Array.isArray(r.images) ? r.images.filter(Boolean) : [],
    stock_status: String(r.stock_status || "Sẵn hàng / Đặt hàng theo BOM"),
    is_featured: Boolean(r.is_featured),
  }));

  return <HomeClient products={products} />;
}