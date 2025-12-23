import { promises as fs } from "fs";
import path from "path";
import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  partNumber: z.string(),
  brand: z.string().optional(),
  category: z.string().optional(),
  model: z.string().optional(),
  interchange: z.string().optional(), // 曲轴零件号互换关系表
  nwKg: z.number().optional(),
  gwNoPalletKg: z.number().optional(),
  gwWithPalletKg: z.number().optional(),
  castNetKg: z.number().optional(),
  castGrossKg: z.number().optional(),
  volumeWithFrame: z.string().optional(),
  volumeNoV: z.string().optional(), // legacy, will be ignored
  coverImage: z.string().optional(),
  images: z.array(z.string()).default([]),
  quoteFile: z.string().optional(), // 报价文件
  specsFile: z.string().optional(), // 规格表文件
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Product = z.infer<typeof productSchema>;

const dataPath = path.join(process.cwd(), "data", "products.json");

export async function readProducts(): Promise<Product[]> {
  const raw = await fs.readFile(dataPath, "utf-8");
  const parsed = JSON.parse(raw);
  return z.array(productSchema).parse(parsed);
}

export async function writeProducts(products: Product[]) {
  await fs.writeFile(dataPath, JSON.stringify(products, null, 2), "utf-8");
}

export async function upsertProduct(product: Product) {
  const products = await readProducts();
  const idx = products.findIndex((p) => p.id === product.id);
  if (idx >= 0) {
    products[idx] = product;
  } else {
    products.push(product);
  }
  await writeProducts(products);
  return product;
}

export function nowISO() {
  return new Date().toISOString();
}

