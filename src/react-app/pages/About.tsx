 "use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Target, Users, Award, TrendingUp, FileText } from "lucide-react";
import { useTranslation, TranslationKey } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import NavBar from "@/react-app/components/NavBar";
import SiteFooter from "@/react-app/components/SiteFooter";

export default function AboutPage() {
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
      <div className="pt-32 pb-16 bg-gradient-to-br from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="h-5 w-5 mr-2" />
            {t("nav_home")}
          </Link>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{t("about_title")}</h1>
          <p className="text-xl text-red-100 max-w-3xl">
            {t("about_heading")}
          </p>
        </div>
      </div>

      {/* Company Story */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              {t("about_heading")}
            </h2>
            
            <div className="space-y-6 mb-12">
              <p className="text-lg text-gray-600 leading-relaxed">
                {t("about_desc1")}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t("about_desc2")}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t("about_desc3")}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t("about_desc4")}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t("about_desc5")}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t("about_desc6")}
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                {t("about_desc7")}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="text-center bg-gradient-to-br from-red-50 to-white p-6 rounded-2xl border border-red-100">
                <div className="text-5xl font-bold text-red-600 mb-2">25+</div>
                <div className="text-sm text-gray-600">{t("about_years")}</div>
              </div>
              <div className="text-center bg-gradient-to-br from-red-50 to-white p-6 rounded-2xl border border-red-100">
                <div className="text-5xl font-bold text-red-600 mb-2">500+</div>
                <div className="text-sm text-gray-600">{t("about_clients")}</div>
              </div>
              <div className="text-center bg-gradient-to-br from-red-50 to-white p-6 rounded-2xl border border-red-100">
                <div className="text-5xl font-bold text-red-600 mb-2">98%</div>
                <div className="text-sm text-gray-600">{t("about_satisfaction")}</div>
              </div>
            </div>
          </div>

          {/* Company Information Section */}
          <div className="mb-20 bg-gradient-to-br from-red-50 to-white rounded-3xl p-12 border border-red-100">
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center">
                <FileText className="h-8 w-8 text-white" />
              </div>
              <div className="ml-4">
                <h2 className="text-3xl font-bold text-gray-900">{t("company_details_title")}</h2>
                <p className="text-gray-600 mt-1">{t("company_details_subtitle")}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🏢</span>
                  {t("company_info")}
                </h3>
                <div className="space-y-3 text-sm">
                  <div className="flex">
                    <span className="text-gray-600 w-32 flex-shrink-0">{t("company_full_name")}:</span>
                    <span className="text-gray-900 font-medium">{t("company_full_name_value")}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 flex-shrink-0">{t("company_english_name")}:</span>
                    <span className="text-gray-900">{t("company_english_name_value")}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 flex-shrink-0">{t("company_credit_code")}:</span>
                    <span className="text-gray-900 font-mono">{t("company_credit_code_value")}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 flex-shrink-0">{t("company_registered_address")}:</span>
                    <span className="text-gray-900">{t("company_registered_address_value")}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 flex-shrink-0">{t("company_production_address")}:</span>
                    <span className="text-gray-900">{t("company_production_address_value")}</span>
                  </div>
                  <div className="flex">
                    <span className="text-gray-600 w-32 flex-shrink-0">{t("company_main_products")}:</span>
                    <span className="text-gray-900">{t("company_main_products_value")}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <span className="text-2xl mr-2">🎯</span>
                  {t("company_culture")}
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-bold text-red-600 mb-2">{t("company_mission_title")}</h4>
                    <p className="text-gray-600 text-sm">{t("company_mission_text")}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-600 mb-2">{t("company_vision_title")}</h4>
                    <p className="text-gray-600 text-sm">{t("company_vision_text")}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-red-600 mb-2">{t("company_values_title")}</h4>
                    <p className="text-gray-600 text-sm">{t("company_values_text")}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications Display */}
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <span className="text-3xl mr-3">🏆</span>
                {t("certifications_title")}
              </h3>
              
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                {/* ISO 14001 Chinese */}
                <div className="border-2 border-green-100 rounded-xl p-3 hover:border-green-300 transition-all">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">🌍</span>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">ISO 14001:2015</h4>
                      <p className="text-xs text-gray-600">环境管理体系</p>
                    </div>
                  </div>
                  <img 
                    src="https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/514%E3%80%81%E4%B8%B9%E6%B1%9F%E5%8F%A3%E5%B8%82%E4%B8%9C%E5%8F%91%E6%9B%B2%E8%BD%B4%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8ES-%E8%AF%81%E4%B9%A6_01.jpg"
                    alt="ISO 14001 Certificate Chinese"
                    className="w-full h-auto rounded-lg"
                  />
                </div>

                {/* ISO 14001 English */}
                <div className="border-2 border-green-100 rounded-xl p-3 hover:border-green-300 transition-all">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">🌍</span>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">ISO 14001:2015</h4>
                      <p className="text-xs text-gray-600">Environmental Management</p>
                    </div>
                  </div>
                  <img 
                    src="https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/514%E3%80%81%E4%B8%B9%E6%B1%9F%E5%8F%A3%E5%B8%82%E4%B8%9C%E5%8F%91%E6%9B%B2%E8%BD%B4%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8ES-%E8%AF%81%E4%B9%A6_04.jpg"
                    alt="ISO 14001 Certificate English"
                    className="w-full h-auto rounded-lg"
                  />
                </div>

                {/* ISO 45001 Chinese */}
                <div className="border-2 border-red-100 rounded-xl p-3 hover:border-red-300 transition-all">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">🛡️</span>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">ISO 45001:2018</h4>
                      <p className="text-xs text-gray-600">职业健康安全管理体系</p>
                    </div>
                  </div>
                  <img 
                    src="https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/514%E3%80%81%E4%B8%B9%E6%B1%9F%E5%8F%A3%E5%B8%82%E4%B8%9C%E5%8F%91%E6%9B%B2%E8%BD%B4%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8ES-%E8%AF%81%E4%B9%A6_02_01.jpg"
                    alt="ISO 45001 Certificate Chinese"
                    className="w-full h-auto rounded-lg"
                  />
                </div>

                {/* IATF 16949 Chinese */}
                <div className="border-2 border-blue-100 rounded-xl p-3 hover:border-blue-300 transition-all">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">🚗</span>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">IATF 16949:2016</h4>
                      <p className="text-xs text-gray-600">汽车质量管理体系</p>
                    </div>
                  </div>
                  <img 
                    src="https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/16949%E8%AF%81%E4%B9%A6-2024_01.jpg"
                    alt="IATF 16949 Certificate Chinese"
                    className="w-full h-auto rounded-lg"
                  />
                </div>

                {/* IATF 16949 English */}
                <div className="border-2 border-blue-100 rounded-xl p-3 hover:border-blue-300 transition-all">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">🚗</span>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">IATF 16949:2016</h4>
                      <p className="text-xs text-gray-600">Automotive Quality System</p>
                    </div>
                  </div>
                  <img 
                    src="https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/16949%E8%AF%81%E4%B9%A6-2024_02.jpg"
                    alt="IATF 16949 Certificate English"
                    className="w-full h-auto rounded-lg"
                  />
                </div>

                {/* ISO 14001 Chinese 2 */}
                <div className="border-2 border-green-100 rounded-xl p-3 hover:border-green-300 transition-all">
                  <div className="flex items-center mb-2">
                    <span className="text-xl mr-2">🌍</span>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">ISO 14001:2015</h4>
                      <p className="text-xs text-gray-600">环境管理体系认证</p>
                    </div>
                  </div>
                  <img 
                    src="https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/514%E3%80%81%E4%B8%B9%E6%B1%9F%E5%8F%A3%E5%B8%82%E4%B8%9C%E5%8F%91%E6%9B%B2%E8%BD%B4%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8ES-%E8%AF%81%E4%B9%A6_02.jpg"
                    alt="ISO 14001 Certificate Chinese 2"
                    className="w-full h-auto rounded-lg"
                  />
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border border-blue-100">
                <h4 className="font-bold text-gray-900 mb-3">{t("certification_scope")}</h4>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-gray-900 mb-2">ISO 45001:2018:</p>
                    <p className="text-gray-600">{t("iso_45001_scope")}</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 mb-2">ISO 14001:2015:</p>
                    <p className="text-gray-600">{t("iso_14001_scope")}</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <p className="text-xs text-gray-600">
                    <strong>{t("certification_authority")}:</strong> 安知认证有限公司 (ANZHI CERTIFICATION CO.,LTD.)
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Values */}
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl border border-red-100">
              <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center mb-4">
                <Target className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t("values_mission_title")}</h3>
              <p className="text-gray-600">
                {t("values_mission_desc")}
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl border border-red-100">
              <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center mb-4">
                <Users className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t("values_team_title")}</h3>
              <p className="text-gray-600">
                {t("values_team_desc")}
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl border border-red-100">
              <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center mb-4">
                <Award className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t("values_quality_title")}</h3>
              <p className="text-gray-600">
                {t("values_quality_desc")}
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-white p-8 rounded-2xl border border-red-100">
              <div className="w-14 h-14 bg-red-600 rounded-xl flex items-center justify-center mb-4">
                <TrendingUp className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{t("values_innovation_title")}</h3>
              <p className="text-gray-600">
                {t("values_innovation_desc")}
              </p>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">{t("timeline_title")}</h2>
            <TimelineSection t={t} />
          </div>

          {/* CTA */}
          <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-3xl p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("cta_join_title")}
            </h2>
            <p className="text-xl text-red-100 mb-8 max-w-2xl mx-auto">
              {t("cta_join_desc")}
            </p>
            <Link
              href="/#contact"
              className="inline-block px-8 py-4 bg-white text-red-600 rounded-lg hover:bg-gray-100 transition-all transform hover:scale-105 font-medium text-lg shadow-xl"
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

function TimelineSection({ t }: { t: (key: TranslationKey) => string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const timelineItems = [
    {
      year: "2002",
      title: t("timeline_2002_title"),
      description: t("timeline_2002_desc"),
    },
    {
      year: "2016",
      title: t("timeline_2016_title"),
      description: t("timeline_2016_desc"),
    },
    {
      year: "2017",
      title: t("timeline_2017_title"),
      description: t("timeline_2017_desc"),
    },
  ];

  return (
    <div className="relative max-w-5xl mx-auto px-4">
      {/* 时间轴线 */}
      <div className="absolute left-12 md:left-16 top-0 bottom-0 w-1 bg-gradient-to-b from-red-600 via-red-500 to-red-600 opacity-30"></div>

      <div className="space-y-16">
        {timelineItems.map((item, index) => (
          <div
            key={index}
            className="relative flex items-start gap-6 md:gap-8 cursor-pointer group"
            onClick={() => setActiveIndex(activeIndex === index ? null : index)}
          >
            {/* 时间节点 */}
            <div className="relative z-10 flex-shrink-0">
              <div
                className={`w-20 h-20 md:w-24 md:h-24 rounded-full flex items-center justify-center text-lg md:text-xl font-bold text-white transition-all duration-500 ${
                  activeIndex === index
                    ? "bg-gradient-to-br from-red-600 to-red-700 scale-110 shadow-2xl shadow-red-600/50 ring-4 ring-red-200"
                    : "bg-gradient-to-br from-red-500 to-red-600 group-hover:from-red-600 group-hover:to-red-700 group-hover:scale-105 shadow-lg"
                }`}
              >
                {item.year}
              </div>
              {/* 连接线（最后一个不需要） */}
              {index < timelineItems.length - 1 && (
                <div className="absolute left-1/2 top-full w-0.5 h-16 bg-gradient-to-b from-red-500 via-red-400 to-transparent transform -translate-x-1/2 opacity-50"></div>
              )}
            </div>

            {/* 内容卡片 */}
            <div
              className={`flex-1 pt-1 transition-all duration-500 ${
                activeIndex === index ? "translate-x-3" : "group-hover:translate-x-2"
              }`}
            >
              <div
                className={`bg-white rounded-2xl p-6 md:p-8 border-2 transition-all duration-500 ${
                  activeIndex === index
                    ? "border-red-600 shadow-2xl shadow-red-600/20 scale-105"
                    : "border-gray-200 group-hover:border-red-300 group-hover:shadow-xl"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3
                    className={`text-xl md:text-2xl font-bold transition-colors duration-300 ${
                      activeIndex === index ? "text-red-600" : "text-gray-900 group-hover:text-red-600"
                    }`}
                  >
                    {item.title}
                  </h3>
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      activeIndex === index
                        ? "bg-red-100 text-red-600 rotate-180"
                        : "bg-gray-100 text-gray-400 group-hover:bg-red-50 group-hover:text-red-500"
                    }`}
                  >
                    <span className="text-sm">▼</span>
                  </div>
                </div>
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    activeIndex === index ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-gray-600 leading-relaxed text-base md:text-lg">{item.description}</p>
                </div>
                {activeIndex !== index && (
                  <div className="mt-2 text-sm text-gray-400 group-hover:text-gray-500 transition-colors">
                    点击查看详情
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
