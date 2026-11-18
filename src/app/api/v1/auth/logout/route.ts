import { NextResponse } from "next/server";
import { SESSION_COOKIE } from "@/app/lib/auth/session";

export async function POST() {
  const res = NextResponse.json({ data: { ok: true } });
  res.cookies.delete(SESSION_COOKIE);
  return res;
}
