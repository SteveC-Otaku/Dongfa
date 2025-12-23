 "use client";
import { useEffect, useState } from "react";
import { ChevronRight, Shield, CheckCircle, Clock, FileText, X, Phone, Mail, FileCheck, Wrench } from "lucide-react";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import NavBar from "@/react-app/components/NavBar";
import SiteFooter from "@/react-app/components/SiteFooter";

export default function WarrantyPage() {
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter']">
      <NavBar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-red-600 to-red-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-6">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light text-white mb-6">
              {t("warranty_title")}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto font-light">
              {t("warranty_subtitle")}
            </p>
          </div>
        </div>
      </section>

      {/* Warranty Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-8 bg-red-50 rounded-lg">
              <Clock className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">2 {t("warranty_years")}</h3>
              <p className="text-gray-600">{t("warranty_period_desc")}</p>
            </div>
            <div className="text-center p-8 bg-red-50 rounded-lg">
              <CheckCircle className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">100%</h3>
              <p className="text-gray-600">{t("warranty_coverage_desc")}</p>
            </div>
            <div className="text-center p-8 bg-red-50 rounded-lg">
              <FileText className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-3xl font-bold text-gray-900 mb-2">{t("warranty_free")}</h3>
              <p className="text-gray-600">{t("warranty_service_desc")}</p>
            </div>
          </div>

          <div className="prose max-w-none">
            <h2 className="text-3xl font-light text-gray-900 mb-6">{t("warranty_policy_title")}</h2>
            <div className="bg-gray-50 p-8 rounded-lg mb-8">
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                {t("warranty_intro")}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {t("warranty_commitment")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Details */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-12 text-center">
            {t("warranty_coverage_title")}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <CheckCircle className="h-6 w-6 text-green-600 mr-3" />
                {t("warranty_covered_title")}
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{t("warranty_covered_1")}</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{t("warranty_covered_2")}</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{t("warranty_covered_3")}</span>
                </li>
                <li className="flex items-start">
                  <ChevronRight className="h-5 w-5 text-red-600 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{t("warranty_covered_4")}</span>
                </li>
              </ul>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6 flex items-center">
                <X className="h-6 w-6 text-red-600 mr-3" />
                {t("warranty_not_covered_title")}
              </h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <X className="h-5 w-5 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{t("warranty_not_covered_1")}</span>
                </li>
                <li className="flex items-start">
                  <X className="h-5 w-5 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{t("warranty_not_covered_2")}</span>
                </li>
                <li className="flex items-start">
                  <X className="h-5 w-5 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{t("warranty_not_covered_3")}</span>
                </li>
                <li className="flex items-start">
                  <X className="h-5 w-5 text-gray-400 mr-2 mt-1 flex-shrink-0" />
                  <span className="text-gray-700">{t("warranty_not_covered_4")}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Claims Process - Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-light text-gray-900 mb-16 text-center">
            {t("warranty_claim_title")}
          </h2>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gray-200 transform -translate-x-1/2"></div>
            
            {/* Steps */}
            <div className="space-y-12 md:space-y-16">
              {[
                {
                  number: 1,
                  icon: Phone,
                  title: t("warranty_step_1_title"),
                  desc: t("warranty_step_1_desc"),
                  color: "bg-red-primary",
                  iconBg: "bg-red-primary/10",
                  iconColor: "text-red-primary",
                },
                {
                  number: 2,
                  icon: FileText,
                  title: t("warranty_step_2_title"),
                  desc: t("warranty_step_2_desc"),
                  color: "bg-red-primary",
                  iconBg: "bg-red-primary/10",
                  iconColor: "text-red-primary",
                },
                {
                  number: 3,
                  icon: FileCheck,
                  title: t("warranty_step_3_title"),
                  desc: t("warranty_step_3_desc"),
                  color: "bg-red-primary",
                  iconBg: "bg-red-primary/10",
                  iconColor: "text-red-primary",
                },
                {
                  number: 4,
                  icon: Wrench,
                  title: t("warranty_step_4_title"),
                  desc: t("warranty_step_4_desc"),
                  color: "bg-red-primary",
                  iconBg: "bg-red-primary/10",
                  iconColor: "text-red-primary",
                },
              ].map((step, index) => {
                const Icon = step.icon;
                const isActive = activeStep === step.number;
                const isEven = index % 2 === 0;
                
                return (
                  <div
                    key={step.number}
                    className={`relative flex flex-col md:flex-row items-center gap-6 md:gap-8 ${
                      isEven ? "md:flex-row" : "md:flex-row-reverse"
                    }`}
                    onMouseEnter={() => setActiveStep(step.number)}
                    onMouseLeave={() => setActiveStep(null)}
                  >
                    {/* Left/Right Content */}
                    <div className={`flex-1 ${isEven ? "md:text-right md:pr-8" : "md:text-left md:pl-8"} transition-all duration-300 ${isActive ? "scale-105" : ""}`}>
                      <div className={`inline-block bg-white rounded-lg border-2 p-6 shadow-md transition-all duration-300 ${
                        isActive 
                          ? "border-red-primary shadow-lg shadow-red-primary/20" 
                          : "border-gray-200 hover:border-gray-300"
                      }`}>
                        <h3 className={`text-xl font-semibold mb-2 transition-colors ${
                          isActive ? "text-red-primary" : "text-gray-900"
                        }`}>
                          {step.title}
                        </h3>
                        <p className={`text-gray-600 transition-colors ${
                          isActive ? "text-gray-700" : ""
                        }`}>
                          {step.desc}
                        </p>
                      </div>
                    </div>

                    {/* Center Circle */}
                    <div className="relative z-10 flex-shrink-0">
                      <div
                        className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isActive
                            ? `${step.color} scale-110 shadow-lg shadow-red-primary/30`
                            : "bg-white border-4 border-gray-200 hover:border-red-primary"
                        }`}
                      >
                        {isActive ? (
                          <Icon className="h-8 w-8 text-white" />
                        ) : (
                          <span className={`text-2xl font-bold transition-colors ${
                            isActive ? "text-white" : "text-gray-400"
                          }`}>
                            {step.number}
                          </span>
                        )}
                      </div>
                      {/* Pulse effect when active */}
                      {isActive && (
                        <div className="absolute inset-0 rounded-full bg-red-primary animate-ping opacity-20"></div>
                      )}
                    </div>

                    {/* Right/Left Spacer */}
                    <div className="flex-1 hidden md:block"></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-red-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-light text-white mb-6">
            {t("warranty_cta_title")}
          </h2>
          <p className="text-xl text-white/90 mb-8">
            {t("warranty_cta_desc")}
          </p>
          <a
            href="/#contact"
            className="inline-block px-8 py-4 bg-white text-red-600 rounded-md hover:bg-gray-100 transition-all font-medium text-lg"
          >
            {t("contact_us")}
          </a>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
