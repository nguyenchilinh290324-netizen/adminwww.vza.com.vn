import { unstable_noStore as noStore } from "next/cache";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { sql } from "@/lib/db";
import { ProductGallery } from "@/components/ProductGallery";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const fetchCache = "force-no-store";

type Props = { params: { slug: string } };

function normalizeUrl(url: string): string {
  const s = url.trim();
  if (!s) return "";
  if (s.startsWith("//")) return `https:${s}`;
  return s;
}

function extractImages(product: Record<string, any>): string[] {
  const raw = product.images;
  let list: string[] = [];

  if (Array.isArray(raw)) {
    list = raw.map((x) => normalizeUrl(String(x || ""))).filter(Boolean);
  } else if (typeof raw === "string" && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        list = parsed.map((x) => normalizeUrl(String(x || ""))).filter(Boolean);
      }
    } catch {
      const single = normalizeUrl(raw);
      if (single) list = [single];
    }
  }

  if (list.length > 0) return list.slice(0, 8);
  const mainImg = normalizeUrl(String(product.image_url || ""));
  return mainImg ? [mainImg] : [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  noStore();
  const rows = await sql`SELECT * FROM products WHERE slug = ${params.slug} LIMIT 1`;
  const product = rows[0];
  if (!product) return { title: "Không tìm thấy sản phẩm" };

  const gallery = extractImages(product);

  return {
    title: `${product.name_vi} (${product.part_number})`,
    description: product.highlight_vi,
    openGraph: {
      title: `${product.name_vi} | VZA.COM.VN`,
      description: product.highlight_vi,
      images: gallery.length > 0 ? gallery : [],
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  noStore();
  const rows = await sql`SELECT * FROM products WHERE slug = ${params.slug} LIMIT 1`;
  const product = rows[0];
  if (!product) notFound();

  const gallery = extractImages(product);
  const specs: { label: string; value: string }[] = Array.isArray(product.specs)
    ? product.specs
    : [];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name_vi,
    sku: product.part_number,
    brand: { "@type": "Brand", name: product.brand },
    description: product.highlight_vi,
    image: gallery.length > 0 ? gallery : undefined,
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "VND",
      url: `https://www.vza.com.vn/san-pham/${product.slug}`,
    },
  };

  return (
    <main className="min-h-screen bg-slate-50 py-10 px-4">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />

      <div className="max-w-5xl mx-auto space-y-5">
        {/* Breadcrumb quay lại trang chủ */}
        <nav className="text-xs text-slate-500 flex items-center gap-2">
          <Link href="/" className="hover:text-sky-600 font-medium">
            Trang chủ
          </Link>
          <span>/</span>
          <span className="font-semibold text-slate-700">{product.brand}</span>
          <span>/</span>
          <span className="text-slate-900 truncate">{product.part_number}</span>
        </nav>

        <div className="grid md:grid-cols-2 gap-8 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          {/* Cột trái: Bộ sưu tập tối đa 8 ảnh */}
          <ProductGallery
            images={gallery}
            alt={`${product.name_vi} - ${product.part_number}`}
          />

          {/* Cột phải: Thông tin & Bảng thông số */}
          <div className="space-y-4">
            <span className="inline-block text-xs font-bold uppercase px-2.5 py-1 rounded bg-sky-50 text-sky-700 border border-sky-200">
              {product.brand} • {product.part_number}
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 leading-snug">
              {product.name_vi}
            </h1>
            {product.highlight_vi && (
              <p className="text-sm text-slate-600 leading-relaxed">
                {product.highlight_vi}
              </p>
            )}

            <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2 inline-block">
              Tình trạng: {product.stock_status || "Sẵn hàng / Đặt hàng theo BOM"}
            </div>

            {specs.length > 0 && (
              <div className="pt-2">
                <h2 className="text-sm font-bold text-slate-900 mb-2">
                  Thông số kỹ thuật
                </h2>
                <table className="w-full text-sm border border-slate-200 rounded-lg overflow-hidden">
                  <tbody>
                    {specs.map((row, idx) => (
                      <tr key={idx} className="border-b border-slate-200 last:border-b-0">
                        <th className="text-left p-2.5 bg-slate-50 font-medium text-slate-700 w-2/5">
                          {row.label}
                        </th>
                        <td className="p-2.5 text-slate-900">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="https://zalo.me/0933935329"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition"
              >
                Báo giá nhanh qua Zalo ({product.part_number})
              </a>
              {product.datasheet_url && (
                <a
                  href={product.datasheet_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-semibold transition"
                >
                  Tải Catalog PDF
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}