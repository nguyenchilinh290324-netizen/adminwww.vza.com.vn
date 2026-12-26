import { unstable_noStore as noStore } from "next/cache";
import { sql } from "@/lib/db";
import { HomeClient, HomeProduct } from "@/components/HomeClient";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

function normalizeUrl(url: string): string {
  const s = url.trim();
  if (!s) return "";
  if (s.startsWith("//")) return `https:${s}`;
  return s;
}

function parseImages(val: unknown): string[] {
  if (Array.isArray(val)) {
    return val.map((x) => normalizeUrl(String(x || ""))).filter(Boolean);
  }
  if (typeof val === "string" && val.trim()) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        return parsed.map((x) => normalizeUrl(String(x || ""))).filter(Boolean);
      }
    } catch {
      const single = normalizeUrl(val);
      return single ? [single] : [];
    }
  }
  return [];
}

export default async function HomePage() {
  noStore();

  const rows = await sql`
    SELECT id, slug, part_number, brand, name_vi, name_en,
           highlight_vi, image_url, images, stock_status, is_featured
    FROM products
    ORDER BY
      CASE WHEN (image_url IS NOT NULL AND image_url <> '') OR jsonb_array_length(COALESCE(images, '[]'::jsonb)) > 0 THEN 0 ELSE 1 END,
      is_featured DESC,
      id DESC
  `;

  const products: HomeProduct[] = rows.map((r: Record<string, any>) => {
    const imgs = parseImages(r.images);
    const imgUrl = normalizeUrl(String(r.image_url || ""));
    return {
      id: Number(r.id),
      slug: String(r.slug || ""),
      part_number: String(r.part_number || ""),
      brand: String(r.brand || ""),
      name_vi: String(r.name_vi || ""),
      name_en: String(r.name_en || ""),
      highlight_vi: String(r.highlight_vi || ""),
      image_url: imgUrl || imgs[0] || "",
      images: imgs.length > 0 ? imgs : imgUrl ? [imgUrl] : [],
      stock_status: String(r.stock_status || "Sẵn hàng / Đặt hàng theo BOM"),
      is_featured: Boolean(r.is_featured),
    };
  });

  return <HomeClient products={products} />;
}