import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isAuthorized } from "@/lib/auth";
import { readProducts, writeProducts, nowISO } from "@/lib/products";

export const runtime = "nodejs";

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const body = await req.json();
  const products = await readProducts();
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  products[idx] = { ...products[idx], ...body, updatedAt: nowISO() };
  await writeProducts(products);
  return NextResponse.json(products[idx]);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const products = await readProducts();
  const target = products.find((p) => p.id === id);
  const filtered = products.filter((p) => p.id !== id);
  await writeProducts(filtered);

  // 删除本地图片文件（忽略错误）
  if (target?.images?.length) {
    for (const url of target.images) {
      const rel = url.replace(/^\/+/, "");
      const filePath = path.join(process.cwd(), rel);
      try {
        await fs.unlink(filePath);
      } catch {
        // ignore
      }
    }
  }

  return NextResponse.json({ ok: true });
}

