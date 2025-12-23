 "use client";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import NavBar from "@/react-app/components/NavBar";
import SiteFooter from "@/react-app/components/SiteFooter";
import { brands } from "@/react-app/data/brands";

export default function ProductsPage() {
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter']">
      <NavBar />

      {/* Page Header */}
      <div className="pt-32 pb-12 bg-gradient-to-br from-red-primary to-red-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-2" />
            {t("nav_home")}
          </Link>
          <h1 className="text-h1 md:text-5xl font-semibold mb-6" style={{ lineHeight: '1.25' }}>{t("products_title")}</h1>
          <p className="text-body-lg text-white/90 max-w-3xl">
            {t("products_subtitle")}
          </p>
        </div>
      </div>

      {/* Brands Display */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-semibold text-gray-900 mb-4" style={{ lineHeight: '1.30' }}>{t("select_by_brand")}</h2>
            <p className="text-body-lg text-gray-700">{t("brand_subtitle")}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {brands.map((brand) => (
              <Link
                key={brand.id}
              href={`/products/${brand.id}`}
                className="group bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-100 hover:border-red-300"
              >
                <div className="p-6 text-center">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-50 to-white rounded-xl flex items-center justify-center border-2 border-gray-300 group-hover:border-red-primary transition-all overflow-hidden">
                    {brand.logo ? (
                      <img src={brand.logo} alt={brand.name} className="w-full h-full object-contain p-2" />
                    ) : (
                      <span className="text-3xl">🚗</span>
                    )}
                  </div>
                  <h3 className="text-h4 font-medium text-gray-900 mb-2 group-hover:text-red-primary transition-colors" style={{ lineHeight: '1.40' }}>
                    {currentLang === 'zh' ? brand.name : brand.nameEn}
                  </h3>
                  <p className="text-caption text-gray-500 mb-3">{currentLang === 'zh' ? brand.nameEn : ''}</p>
                  {brand.hasCamshaft && (
                    <div className="inline-flex items-center px-3 py-1 bg-success/10 text-success rounded-full text-caption font-medium border border-success/20">
                      {t("has_camshaft")}
                    </div>
                  )}
                  <div className="mt-4 flex items-center justify-center text-red-primary font-medium text-body group-hover:translate-x-1 transition-transform">
                    {t("view_products")} <ChevronRight className="h-4 w-4 ml-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-red-primary to-red-dark rounded-lg p-8 text-center text-white">
            <h2 className="text-h2 font-semibold mb-4" style={{ lineHeight: '1.30' }}>
              {t("custom_products_title")}
            </h2>
            <p className="text-body-lg text-white/90 mb-8 max-w-2xl mx-auto">
              {t("custom_products_desc")}
            </p>
            <Link
              href="/#contact"
              className="btn-secondary bg-white text-red-primary hover:bg-gray-100"
            >
              {t("contact_submit")}
            </Link>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
