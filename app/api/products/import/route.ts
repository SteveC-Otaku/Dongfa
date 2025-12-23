import { NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";
import { readProducts, writeProducts, nowISO, productSchema } from "@/lib/products";
import * as XLSX from "xlsx";
import { nanoid } from "nanoid";

export const runtime = "nodejs";

function toNumber(val: any): number | undefined {
  const num = Number(val);
  return Number.isFinite(num) ? num : undefined;
}

export async function POST(req: Request) {
  if (!isAuthorized(req.headers.get("authorization"))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const formData = await req.formData();
  const file = formData.get("file");
  if (!file || !(file instanceof File)) {
    return NextResponse.json({ error: "file is required" }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const workbook = XLSX.read(buffer, { type: "buffer" });
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows: any[] = XLSX.utils.sheet_to_json(sheet, { defval: "" });

  const products = await readProducts();
  const now = nowISO();
  let inserted = 0;

  for (const row of rows) {
    const rawPart =
      row.partNumber ??
      row["零件号"] ??
      row["part_number"] ??
      Object.values(row).find((v) => typeof v === "string" && v.trim());

    const product = {
      id: nanoid(),
      partNumber: String(rawPart ?? "").trim(),
      brand: (row.brand || row["品牌"] || "").trim() || undefined,
      category: undefined,
      model: undefined,
      interchange: (row.interchange ?? row["曲轴零件号互换关系表"] ?? "").trim() || undefined,
      nwKg: toNumber(row.nwKg ?? row["NW (kg)"] ?? row["NW"]),
      gwNoPalletKg: toNumber(row.gwNoPalletKg ?? row["GW (kg)不含托盘"] ?? row["GW不含托盘"]),
      gwWithPalletKg: toNumber(row.gwWithPalletKg ?? row["GW (kg)含托盘"] ?? row["GW含托盘"]),
      castNetKg: toNumber(row.castNetKg ?? row["铸净重(kg)"] ?? row["铸净重"]),
      castGrossKg: toNumber(row.castGrossKg ?? row["铸毛重(kg)"] ?? row["铸毛重"]),
      volumeWithFrame:
        (row.volumeWithFrame ??
          row["volume含支架（外箱尺寸）"] ??
          row["volume含支架 (外箱尺寸)"] ??
          row["外箱尺寸含支架"] ??
          "").trim() || undefined,
      volumeNoV: undefined,
      images: [],
      createdAt: now,
      updatedAt: now,
    };

    if (!product.partNumber) continue;
    const parsed = productSchema.parse(product);
    products.push(parsed);
    inserted += 1;
  }

  await writeProducts(products);

  return NextResponse.json({ imported: inserted, total: products.length });
}

