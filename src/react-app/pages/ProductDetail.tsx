"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Download, FileText, ImageIcon, ShieldCheck } from "lucide-react";
import NavBar from "@/react-app/components/NavBar";
import SiteFooter from "@/react-app/components/SiteFooter";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import { getBrandById } from "@/react-app/data/brands";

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
  description?: string;
  quoteFile?: string;
  specsFile?: string;
};

interface ProductDetailPageProps {
  brandId: string;
  productId: string;
}

export default function ProductDetailPage({ brandId, productId }: ProductDetailPageProps) {
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);
  const brand = getBrandById(brandId || "");

  const [product, setProduct] = useState<Product | null>(null);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    async function load() {
      const res = await fetch("/api/products");
      const data: Product[] = await res.json();
      const found = data.find((p) => p.id === productId);
      setProduct(found || null);
      setIdx(0);
    }
    load();
  }, [productId]);

  useEffect(() => {
    if (!product?.images?.length) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % product.images!.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [product?.images]);

  if (!brand || !product) {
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

  const images =
    product.images && product.images.length > 0
      ? product.images
      : product.coverImage
      ? [product.coverImage]
      : [];
  const currentImg = images[idx] || product.coverImage;

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter']">
      <NavBar />

      <div className="pt-28 pb-6 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/products/${brandId}`}
            className="inline-flex items-center text-gray-600 hover:text-red-600 mb-4 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            {t("back")} {currentLang === "zh" ? brand.name : brand.nameEn}
          </Link>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Link href="/products" className="hover:text-red-600">
              {t("nav_products")}
            </Link>
            <span>/</span>
            <Link href={`/products/${brandId}`} className="hover:text-red-600">
              {currentLang === "zh" ? brand.name : brand.nameEn}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.partNumber}</span>
          </div>
        </div>
      </div>

      <div className="py-10 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Carousel */}
            <div className="space-y-4">
              <div className="aspect-square bg-white rounded-2xl overflow-hidden shadow-lg border">
                {currentImg ? (
                  <img src={currentImg} alt={product.partNumber} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <ImageIcon className="h-10 w-10" />
                  </div>
                )}
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((img, i) => (
                    <button
                      key={img}
                      onClick={() => setIdx(i)}
                      className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                        i === idx ? "border-red-500 shadow" : "border-gray-200 hover:border-red-300"
                      }`}
                    >
                      <img src={img} alt={product.partNumber} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Info */}
            <div className="space-y-4">
              <div>
                <h1 className="text-h1 font-semibold text-gray-900 mb-2" style={{ lineHeight: '1.25' }}>{product.partNumber}</h1>
                <p className="text-body text-gray-700">{product.interchange || t("interchange_info")}</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <InfoItem label={`${t("nw")} ${t("unit_kg")}`} value={product.nwKg} />
                <InfoItem label={`${t("gw_no_pallet")} ${t("unit_kg")}`} value={product.gwNoPalletKg} />
                <InfoItem label={`${t("gw_with_pallet")} ${t("unit_kg")}`} value={product.gwWithPalletKg} />
                <InfoItem label={`${t("cast_net_weight")} ${t("unit_kg")}`} value={product.castNetKg} />
                <InfoItem label={`${t("cast_gross_weight")} ${t("unit_kg")}`} value={product.castGrossKg} />
                <InfoItem label={t("outer_box_size")} value={product.volumeWithFrame} />
              </div>

              <div className="space-y-2 text-gray-700">
                <p className="font-medium text-gray-900 text-body">{t("product_description")}</p>
                <p className="text-body leading-relaxed" style={{ lineHeight: '1.60' }}>
                  {product.description || t("product_description_placeholder")}
                </p>
              </div>

              <div className="flex gap-3 pt-2">
                {product.quoteFile ? (
                  <a
                    href={product.quoteFile}
                    download
                    className="btn-primary flex items-center gap-2"
                  >
                    <FileText className="h-4 w-4" />
                    {t("request_quote")}
                  </a>
                ) : (
                  <button className="btn-primary flex items-center gap-2 opacity-50 cursor-not-allowed" disabled>
                    <FileText className="h-4 w-4" />
                    {t("request_quote")}
                  </button>
                )}
                {product.specsFile ? (
                  <a
                    href={product.specsFile}
                    download
                    className="btn-secondary flex items-center gap-2"
                  >
                    <Download className="h-4 w-4" />
                    {t("download_specs")}
                  </a>
                ) : (
                  <button className="btn-secondary flex items-center gap-2 opacity-50 cursor-not-allowed" disabled>
                    <Download className="h-4 w-4" />
                    {t("download_specs")}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-12 bg-white rounded-lg border border-gray-300 shadow-sm p-6 space-y-4">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-red-primary" />
              <h3 className="text-h3 font-medium text-gray-900" style={{ lineHeight: '1.35' }}>{t("product_certifications")}</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-table-cell text-gray-700">
              {["IATF 16949:2016", "ISO 9001:2015", "ISO 14001:2015"].map((c) => (
                <div key={c} className="bg-gray-100 border border-gray-300 rounded-4 px-4 py-3">
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value?: number | string }) {
  return (
    <div className="bg-gray-100 rounded-4 p-3 border border-gray-300">
      <p className="text-caption text-gray-500 mb-1">{label}</p>
      <p className="font-medium text-gray-900 text-table-cell">{value ?? "-"}</p>
    </div>
  );
}


