import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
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
      UPDATE products SET
        slug = ${slug},
        part_number = ${part_number},
        category_id = ${category_id},
        sub_category_id = ${sub_category_id},
        brand_origin = ${brand_origin},
        brand = ${brand},
        name_vi = ${name_vi},
        name_en = ${name_en},
        highlight_vi = ${highlight_vi},
        highlight_en = ${highlight_en},
        specs = ${JSON.stringify(specs || [])}::jsonb,
        image_url = ${mainImageUrl},
        images = ${JSON.stringify(normalizedImages)}::jsonb,
        datasheet_url = ${datasheet_url || ""},
        stock_status = ${stock_status || "Sẵn hàng / Đặt hàng theo BOM"},
        is_featured = ${Boolean(is_featured)}
      WHERE id = ${Number(params.id)}
      RETURNING *
    `;
    revalidatePath("/");
if (body.slug) revalidatePath(`/san-pham/${body.slug}`);
    return NextResponse.json({ product: rows[0] });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await sql`DELETE FROM products WHERE id = ${Number(params.id)}`;
    return NextResponse.json({ deleted: true });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}