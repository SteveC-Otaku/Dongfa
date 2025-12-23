import { NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { isAuthorized } from "@/lib/auth";
import { productSchema, readProducts, upsertProduct, nowISO } from "@/lib/products";

export const runtime = "nodejs";

export async function GET() {
  const products = await readProducts();
  return NextResponse.json(products);
}

export async function POST(req: Request) {
  if (!isAuthorized(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const parsed = productSchema
    .omit({ createdAt: true, updatedAt: true, id: true })
    .partial({ images: true, coverImage: true, interchange: true, category: true, model: true })
    .parse(body);

  const now = nowISO();
  const product = {
    id: body.id || nanoid(),
    createdAt: body.createdAt || now,
    updatedAt: now,
    ...parsed,
    images: parsed.images || [],
    coverImage: parsed.coverImage,
    interchange: parsed.interchange,
  };

  const saved = await upsertProduct(product);
  return NextResponse.json(saved);
}

