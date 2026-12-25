import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  throw new Error("Thiếu biến môi trường DATABASE_URL trong .env.local hoặc Vercel");
}

export const sql = neon(process.env.DATABASE_URL);