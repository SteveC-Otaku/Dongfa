"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Image as ImageIcon } from "lucide-react";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import NavBar from "@/react-app/components/NavBar";
import SiteFooter from "@/react-app/components/SiteFooter";
import { getBrandById } from "@/react-app/data/brands";

interface BrandDetailPageProps {
  brandId: string;
}

type Product = {
  id: string;
  partNumber: string;
  brand?: string;
  interchange?: string;
  nwKg?: number;
  gwNoPalletKg?: number;
  gwWithPalletKg?: number;
  castNetKg?: number;
  castGrossKg?: number;
  volumeWithFrame?: string;
  coverImage?: string;
  images?: string[];
};

export default function BrandDetailPage({ brandId }: BrandDetailPageProps) {
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);

  const brand = getBrandById(brandId || "");

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      try {
        const res = await fetch("/api/products");
        const data: Product[] = await res.json();
        const filtered = data.filter((p) => {
          const b = (p.brand || "").toLowerCase().trim();
          return (
            b === brandId.toLowerCase() ||
            b === (brand?.name || "").toLowerCase() ||
            b === (brand?.nameEn || "").toLowerCase()
          );
        });
        setProducts(filtered);
      } finally {
        setLoading(false);
      }
    }
    if (brand) fetchProducts();
  }, [brand, brandId]);

  if (!brand) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t("brand_not_found")}</h1>
          <Link href="/products" className="text-red-600 hover:text-red-700 font-medium">
            {t("back_to_products")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter']">
      <NavBar />

      {/* Header */}
      <div className="pt-32 pb-12 bg-gradient-to-br from-red-primary to-red-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/products" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-2" />
            {t("back_to_brands")}
          </Link>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-20 h-20 bg-white rounded-lg flex items-center justify-center overflow-hidden border">
              {brand.logo ? (
                <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain p-2" />
              ) : (
                <span className="text-5xl">🚗</span>
              )}
            </div>
            <div>
              <h1 className="text-h1 md:text-5xl font-semibold" style={{ lineHeight: '1.25' }}>{currentLang === "zh" ? brand.name : brand.nameEn}</h1>
              <p className="text-body-lg text-white/90 mt-2">{currentLang === "zh" ? brand.nameEn : ""}</p>
            </div>
          </div>
          <p className="text-body-lg text-white/90 max-w-3xl mt-4">{brand.description}</p>
        </div>
      </div>

      {/* Products cards */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-h2 font-semibold text-gray-900 mb-2" style={{ lineHeight: '1.30' }}>
                {brand.name} {t("nav_products")}
              </h2>
              <p className="text-body text-gray-700">
                {loading ? t("loading") : products.length === 0 ? t("no_products") : t("total_items").replace("{count}", products.length.toString())}
              </p>
            </div>
          </div>

          {loading ? (
            <p className="text-gray-500">{t("loading")}</p>
          ) : products.length === 0 ? (
            <div className="text-center py-12 text-gray-500">{t("no_products_later")}</div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-white border border-gray-300 rounded-lg shadow-sm hover:shadow-md transition p-6 flex flex-col"
                >
                  <div className="relative h-48 mb-4 overflow-hidden rounded-lg bg-gray-100">
                    {p.coverImage ? (
                      <img
                        src={p.coverImage}
                        alt={p.partNumber}
                        className="w-full h-full object-cover cursor-pointer"
                        onClick={() => setPreview(p.coverImage!)}
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400">
                        <ImageIcon className="h-10 w-10" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="text-h4 font-medium text-gray-900" style={{ lineHeight: '1.40' }}>{p.partNumber}</div>
                    <div className="text-table-cell text-gray-700">{p.interchange || "-"}</div>
                    <div className="text-table-cell text-gray-700">
                      {t("nw")}: {p.nwKg ?? "-"} {t("unit_kg")} | {t("gw")}: {p.gwNoPalletKg ?? "-"} / {p.gwWithPalletKg ?? "-"} {t("unit_kg")}
                    </div>
                    <div className="text-table-cell text-gray-700">{t("cast_net_weight")}: {p.castNetKg ?? "-"} {t("unit_kg")} / {t("cast_gross_weight")}: {p.castGrossKg ?? "-"} {t("unit_kg")}</div>
                    <div className="text-table-cell text-gray-700">{t("outer_box")}: {p.volumeWithFrame || "-"}</div>
                    <div className="text-caption text-gray-500">{t("images_count").replace("{count}", (p.images?.length || 0).toString())}</div>
                  </div>
                  <div className="pt-4">
                    <Link
                      href={`/products/${brand.id}/${p.id}`}
                      className="btn-primary w-full text-center inline-block"
                    >
                      {t("view_details")}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {preview && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-4 max-w-5xl w-full">
            <div className="flex justify-end mb-2">
              <button
                onClick={() => setPreview(null)}
                className="px-3 py-1 text-sm bg-gray-100 rounded hover:bg-gray-200"
              >
                {t("close")}
              </button>
            </div>
            <img src={preview} alt="preview" className="w-full max-h-[80vh] object-contain rounded" />
          </div>
        </div>
      )}

      <SiteFooter />
    </div>
  );
}
