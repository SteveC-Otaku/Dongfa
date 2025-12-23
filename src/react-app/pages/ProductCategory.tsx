 "use client";
import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, Settings, Wrench } from "lucide-react";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import NavBar from "@/react-app/components/NavBar";
import SiteFooter from "@/react-app/components/SiteFooter";
import { getBrandById } from "@/react-app/data/brands";

// TODO: Add actual product data for each brand and category
// This is a placeholder structure that you can expand
const productModels: Record<string, any[]> = {
  // Example data - replace with actual models
  "mercedes-crankshaft": [
    { 
      id: "mb-crk-1", 
      model: "OM651", 
      name: "OM651 曲轴", 
      nameEn: "OM651 Crankshaft",
      description: "适用于奔驰柴油发动机", 
      descriptionEn: "For Mercedes diesel engines"
    },
    { 
      id: "mb-crk-2", 
      model: "M274", 
      name: "M274 曲轴", 
      nameEn: "M274 Crankshaft",
      description: "适用于奔驰汽油发动机", 
      descriptionEn: "For Mercedes gasoline engines"
    },
  ],
  "mercedes-camshaft": [
    { 
      id: "mb-cam-1", 
      model: "OM651", 
      name: "OM651 凸轮轴", 
      nameEn: "OM651 Camshaft",
      description: "适用于奔驰柴油发动机", 
      descriptionEn: "For Mercedes diesel engines"
    },
  ],
};

interface ProductCategoryPageProps {
  brandId: string;
  category: string;
}

export default function ProductCategoryPage({ brandId, category }: ProductCategoryPageProps) {
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);

  const brand = getBrandById(brandId || "");
  const isCrankshaft = category === "crankshaft";
  const key = `${brandId}-${category}`;
  const products = productModels[key] || [];

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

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

  if (!isCrankshaft && !brand.hasCamshaft) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t("no_camshaft_products")}</h1>
          <Link href={`/products/${brandId}`} className="text-red-600 hover:text-red-700 font-medium">
            {t("back_to_brand")}
          </Link>
        </div>
      </div>
    );
  }

  const CategoryIcon = isCrankshaft ? Settings : Wrench;
  const categoryName = isCrankshaft ? t("crankshaft_category") : t("camshaft_category");
  const categoryNameEn = isCrankshaft ? "Crankshaft" : "Camshaft";

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter']">
      <NavBar />

      {/* Page Header */}
      <div className="pt-32 pb-16 bg-gradient-to-br from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href={`/products/${brandId}`} className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-2" />
            {currentLang === 'zh' ? `${t("back")} ${brand.name}` : `${t("back")} ${brand.nameEn}`}
          </Link>
          <div className="flex items-center space-x-4 mb-4">
            <div className="w-20 h-20 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center border-2 border-white/30">
              <CategoryIcon className="h-10 w-10 text-white" />
            </div>
            <div>
              <h1 className="text-5xl md:text-6xl font-bold">{currentLang === 'zh' ? brand.name : brand.nameEn} {categoryName}</h1>
              <p className="text-xl text-red-100 mt-2">{currentLang === 'zh' ? brand.nameEn : ''} {currentLang === 'zh' ? categoryNameEn : ''}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Display */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {products.length > 0 ? (
            <>
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{t("product_models")}</h2>
                <p className="text-lg text-gray-600">
                  {currentLang === 'zh' 
                    ? `为${brand.name}发动机提供的${categoryName}产品`
                    : `${categoryName} ${t("products_for_brand")} ${brand.nameEn} ${t("products_description_suffix")}`
                  }
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-gray-100 hover:border-red-300"
                  >
                    <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                      <img
                        src={isCrankshaft 
                          ? "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070"
                          : "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070"
                        }
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold">
                        {product.model}
                      </div>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-bold text-gray-900 mb-3">
                        {currentLang === 'zh' ? product.name : product.nameEn}
                      </h3>
                      <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                        {currentLang === 'zh' ? product.description : product.descriptionEn}
                      </p>
                      <Link 
                        href={`/products/${brandId}/${category}/${product.id}`}
                        className="block w-full px-4 py-2.5 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-medium text-sm text-center"
                      >
                        {t("view_details")}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-20">
              <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 rounded-2xl flex items-center justify-center">
                <CategoryIcon className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{t("products_pending")}</h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                {currentLang === 'zh' 
                  ? `${brand.name} ${categoryName}${t("products_pending_desc")}`
                  : `${brand.nameEn} ${categoryName} ${t("products_pending_desc")}`
                }
              </p>
              <div className="space-y-4">
                <Link
                  href={`/products/${brandId}`}
                  className="inline-block px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors font-medium"
                >
                  {t("back_to_brand")}
                </Link>
                <div className="block">
                  <Link
                    href="/#contact"
                    className="inline-block px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                  >
                    {t("contact_us_inquiry")}
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* TODO Section for adding products */}
          {products.length > 0 && (
            <div className="mt-12 p-8 bg-blue-50 rounded-2xl border-2 border-dashed border-blue-200">
              <h4 className="font-bold text-gray-900 mb-2">💡 编辑提示</h4>
              <p className="text-gray-600 text-sm mb-3">
                在 <code className="px-2 py-1 bg-white rounded text-xs">src/react-app/pages/ProductCategory.tsx</code> 文件中的 <code className="px-2 py-1 bg-white rounded text-xs">productModels</code> 对象里添加更多型号：
              </p>
              <pre className="bg-white p-4 rounded-lg text-xs overflow-x-auto">
{`"{brandId}-{category}": [
  { 
    id: "unique-id", 
    model: "型号代码", 
    name: "产品名称中文", 
    nameEn: "Product Name English",
    description: "产品描述中文",
    descriptionEn: "Product description in English"
  },
  // 添加更多产品...
]`}
              </pre>
            </div>
          )}
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
