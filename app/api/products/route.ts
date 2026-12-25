import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    const rows = await sql`
      SELECT id, slug, part_number, category_id, sub_category_id, brand_origin,
             brand, name_vi, name_en, highlight_vi, highlight_en, specs,
             image_url, images, datasheet_url, stock_status, is_featured, created_at
      FROM products
      ORDER BY id DESC
    `;
    return NextResponse.json({ products: rows });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      slug, part_number, category_id, sub_category_id, brand_origin,
      brand, name_vi, name_en, highlight_vi, highlight_en, specs,
      image_url, images, datasheet_url, stock_status, is_featured
    } = body;

    const normalizedImages: string[] = Array.isArray(images)
      ? images.filter(Boolean).slice(0, 8)
      : image_url
      ? [image_url]
      : [];

    const mainImageUrl = normalizedImages[0] || image_url || "";

    const rows = await sql`
      INSERT INTO products (
        slug, part_number, category_id, sub_category_id, brand_origin,
        brand, name_vi, name_en, highlight_vi, highlight_en, specs,
        image_url, images, datasheet_url, stock_status, is_featured
      ) VALUES (
        ${slug}, ${part_number}, ${category_id || "cat-07"}, ${sub_category_id || "cat-07-sub-1"},
        ${brand_origin || "china"}, ${brand}, ${name_vi}, ${name_en || name_vi},
        ${highlight_vi || ""}, ${highlight_en || ""}, ${JSON.stringify(specs || [])}::jsonb,
        ${mainImageUrl}, ${JSON.stringify(normalizedImages)}::jsonb,
        ${datasheet_url || ""}, ${stock_status || "Sẵn hàng / Đặt hàng theo BOM"},
        ${Boolean(is_featured)}
      )
      RETURNING *
    `;
    return NextResponse.json({ product: rows[0] }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}