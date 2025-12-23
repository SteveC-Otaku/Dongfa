 "use client";
import { useEffect } from "react";
import Link from "next/link";
import { Lightbulb, Cog, Atom, BarChart3, Bot, CheckCircle2, ArrowRight } from "lucide-react";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import NavBar from "@/react-app/components/NavBar";
import SiteFooter from "@/react-app/components/SiteFooter";

export default function CapabilitiesPage() {
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  const capabilities = [
    {
      icon: Lightbulb,
      title: t("cap_design"),
      description: t("cap_design_desc"),
      details: [
        t("cap_design_detail_1"),
        t("cap_design_detail_2"),
        t("cap_design_detail_3"),
        t("cap_design_detail_4"),
        t("cap_design_detail_5"),
      ],
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconColor: "text-blue-600",
      borderColor: "border-blue-200",
    },
    {
      icon: Cog,
      title: t("cap_development"),
      description: t("cap_development_desc"),
      details: [
        t("cap_development_detail_1"),
        t("cap_development_detail_2"),
        t("cap_development_detail_3"),
        t("cap_development_detail_4"),
      ],
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      iconColor: "text-purple-600",
      borderColor: "border-purple-200",
    },
    {
      icon: Atom,
      title: t("cap_material"),
      description: t("cap_material_desc"),
      details: [
        t("cap_material_detail_1"),
        t("cap_material_detail_2"),
        t("cap_material_detail_3"),
        t("cap_material_detail_4"),
      ],
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconColor: "text-green-600",
      borderColor: "border-green-200",
    },
    {
      icon: BarChart3,
      title: t("cap_data"),
      description: t("cap_data_desc"),
      details: [
        t("cap_data_detail_1"),
        t("cap_data_detail_2"),
        t("cap_data_detail_3"),
        t("cap_data_detail_4"),
      ],
      color: "from-orange-500 to-orange-600",
      bgColor: "bg-orange-50",
      iconColor: "text-orange-600",
      borderColor: "border-orange-200",
    },
    {
      icon: Bot,
      title: t("cap_automation"),
      description: t("cap_automation_desc"),
      details: [
        t("cap_automation_detail_1"),
        t("cap_automation_detail_2"),
        t("cap_automation_detail_4"),
      ],
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      iconColor: "text-red-600",
      borderColor: "border-red-200",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter']">
      <NavBar />

      {/* Hero Section */}
      <div className="pt-32 pb-12 bg-gradient-to-br from-red-primary to-red-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-h1 md:text-5xl font-semibold mb-6" style={{ lineHeight: '1.25' }}>{t("cap_title")}</h1>
          <p className="text-body-lg md:text-xl text-white/90 max-w-3xl mx-auto" style={{ lineHeight: '1.60' }}>
            {t("cap_subtitle")}
          </p>
        </div>
      </div>

      {/* Capabilities Grid */}
      <div className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-h2 font-semibold text-gray-900 mb-4" style={{ lineHeight: '1.30' }}>{t("our_capabilities")}</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((capability, index) => {
              const Icon = capability.icon;
              return (
                <div
                  key={index}
                  className="group bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-300 hover:border-red-primary"
                >
                  <div className="h-1 bg-red-primary"></div>
                  <div className="p-6">
                    <div className="w-14 h-14 bg-gray-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-red-primary/10 transition-colors border border-gray-300">
                      <Icon className="h-7 w-7 text-gray-700 group-hover:text-red-primary transition-colors" />
                    </div>
                    <h3 className="text-h4 font-medium text-gray-900 mb-3" style={{ lineHeight: '1.40' }}>{capability.title}</h3>
                    <p className="text-body text-gray-700 mb-6 font-normal" style={{ lineHeight: '1.60' }}>{capability.description}</p>
                    <ul className="space-y-2">
                      {capability.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-start space-x-2">
                          <CheckCircle2 className="h-4 w-4 text-red-primary mt-1 flex-shrink-0" />
                          <span className="text-table-cell text-gray-700">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-h2 font-semibold text-gray-900 mb-6" style={{ lineHeight: '1.30' }}>
            {currentLang === 'zh' ? '了解更多我们的技术能力' : 'Learn More About Our Technical Capabilities'}
          </h2>
          <p className="text-body-lg text-gray-700 mb-8 font-normal" style={{ lineHeight: '1.60' }}>
            {currentLang === 'zh' 
              ? '我们致力于为客户提供最优质的产品和服务。如果您对我们的技术能力有任何疑问，或希望了解我们如何为您的项目提供支持，请随时与我们联系。'
              : 'We are committed to providing the best products and services to our customers. If you have any questions about our technical capabilities or want to learn how we can support your project, please contact us.'
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="btn-primary inline-flex items-center justify-center"
            >
              {t("hero_explore")}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              href="/#contact"
              className="btn-secondary inline-flex items-center justify-center"
            >
              {t("contact_us")}
            </Link>
          </div>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
