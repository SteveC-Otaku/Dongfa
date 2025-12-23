import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import { isAuthorized } from "@/lib/auth";
import { readProducts, writeProducts } from "@/lib/products";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!isAuthorized(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const productId = formData.get("productId");
  const fileType = formData.get("fileType") as string | null; // "image" | "quote" | "specs"

  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ error: "productId is required" }, { status: 400 });
  }

  const files = formData.getAll("file").filter((f): f is File => f instanceof File);
  if (!files.length) {
    return NextResponse.json({ error: "file is required" }, { status: 400 });
  }

  const uploadDir = path.join(process.cwd(), "public", "uploads", "products");
  await fs.mkdir(uploadDir, { recursive: true });

  const savedUrls: string[] = [];

  for (const file of files) {
    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = path.extname(file.name) || ".bin";
    const fileName = `${Date.now()}-${Math.random().toString(16).slice(2)}${ext}`;
    const filePath = path.join(uploadDir, fileName);
    await fs.writeFile(filePath, buffer);
    savedUrls.push(`/uploads/products/${fileName}`);
  }

  const products = await readProducts();
  const idx = products.findIndex((p) => p.id === productId);
  if (idx >= 0) {
    if (fileType === "quote") {
      products[idx].quoteFile = savedUrls[0];
    } else if (fileType === "specs") {
      products[idx].specsFile = savedUrls[0];
    } else {
      const images = products[idx].images || [];
      images.push(...savedUrls);
      products[idx].images = images;
      if (!products[idx].coverImage && savedUrls.length) {
        products[idx].coverImage = savedUrls[0];
      }
    }
    await writeProducts(products);
  }

  return NextResponse.json({ urls: savedUrls });
}

