import { NextResponse } from "next/server";
import { sql } from "@/lib/db";

export async function GET() {
  try {
    const result = await sql`SELECT NOW() AS current_time`;
    return NextResponse.json({
      status: "ok",
      message: "Kết nối Neon PostgreSQL thành công!",
      time: result[0].current_time,
    });
  } catch (error) {
    return NextResponse.json(
      { status: "error", error: String(error) },
      { status: 500 }
    );
  }
}