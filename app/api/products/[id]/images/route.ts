import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isAuthorized } from "@/lib/auth";
import { readProducts, writeProducts } from "@/lib/products";

export const runtime = "nodejs";

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json();
  const url: string | undefined = body?.url;
  if (!url) {
    return NextResponse.json({ error: "url is required" }, { status: 400 });
  }

  const products = await readProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const images = products[idx].images || [];
  const filtered = images.filter((i) => i !== url);
  products[idx].images = filtered;
  if (products[idx].coverImage === url) {
    products[idx].coverImage = filtered[0];
  }
  await writeProducts(products);

  // 删除本地文件
  const rel = url.replace(/^\/+/, "");
  const filePath = path.join(process.cwd(), rel);
  try {
    await fs.unlink(filePath);
  } catch {
    // ignore
  }

  return NextResponse.json({ ok: true });
}




