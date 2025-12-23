"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import NavBar from "@/react-app/components/NavBar";
import SiteFooter from "@/react-app/components/SiteFooter";

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);

  const heroSlides = [
    {
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2070",
      title: currentLang === 'zh' ? "高科技、可靠性和安全性" : "High Tech, Reliability and Safety",
      subtitle: currentLang === 'zh' ? "专业曲轴制造，品质卓越" : "Professional Crankshaft Manufacturing"
    },
    {
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070",
      title: currentLang === 'zh' ? "传统、技术和信任" : "Tradition, Technology and Trust",
      subtitle: currentLang === 'zh' ? "自2002年以来" : "Since 2002"
    },
    {
      image: "https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2071",
      title: currentLang === 'zh' ? "创新与卓越" : "Innovation and Excellence",
      subtitle: currentLang === 'zh' ? "发动机核心部件专家" : "Engine Core Component Experts"
    }
  ];

  useEffect(() => {
    const link = document.createElement("link");
    link.href = "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap";
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const certificates = [
    {
      title: "ISO 45001:2018",
      icon: "🛡️",
      img: "https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/514%E3%80%81%E4%B8%B9%E6%B1%9F%E5%8F%A3%E5%B8%82%E4%B8%9C%E5%8F%91%E6%9B%B2%E8%BD%B4%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8ES-%E8%AF%81%E4%B9%A6_01.jpg",
      accent: "from-red-primary to-red-200",
    },
    {
      title: "ISO 14001:2015",
      icon: "🌍",
      img: "https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/514%E3%80%81%E4%B8%B9%E6%B1%9F%E5%8F%A3%E5%B8%82%E4%B8%9C%E5%8F%91%E6%9B%B2%E8%BD%B4%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8ES-%E8%AF%81%E4%B9%A6_03.jpg",
      accent: "from-emerald-500 to-emerald-200",
    },
    {
      title: "IATF 16949:2016",
      icon: "🚗",
      img: "https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/16949%E8%AF%81%E4%B9%A6-2024_01.jpg",
      accent: "from-blue-600 to-blue-200",
    },
    {
      title: "ISO 14001:2015",
      icon: "🌍",
      img: "https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/514%E3%80%81%E4%B8%B9%E6%B1%9F%E5%8F%A3%E5%B8%82%E4%B8%9C%E5%8F%91%E6%9B%B2%E8%BD%B4%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8ES-%E8%AF%81%E4%B9%A6_02.jpg",
      accent: "from-emerald-500 to-emerald-200",
    },
    {
      title: "ISO 45001:2018",
      icon: "🛡️",
      img: "https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/514%E3%80%81%E4%B8%B9%E6%B1%9F%E5%8F%A3%E5%B8%82%E4%B8%9C%E5%8F%91%E6%B9%B2%E8%BD%B4%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8ES-%E8%AF%81%E4%B9%A6_02_02.jpg",
      accent: "from-red-primary to-red-200",
    },
    {
      title: "IATF 16949:2016",
      icon: "🚗",
      img: "https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/16949%E8%AF%81%E4%B9%A6-2024_02.jpg",
      accent: "from-blue-600 to-blue-200",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-['Inter']">
      <NavBar />

      {/* Hero Section - Full Screen Slider */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60">
              <img
                src={slide.image}
                alt="Hero"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-black/15"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center px-4">
                <h1 className="text-h1 md:text-5xl lg:text-6xl font-semibold text-white mb-4" style={{ lineHeight: '1.25' }}>
                  {slide.title}
                </h1>
                <p className="text-body-lg md:text-2xl text-white/90 font-normal">
                  {slide.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
        
        {/* Indicators & Arrow */}
        <div className="absolute inset-x-0 bottom-10 flex flex-col items-center gap-3">
          <div className="flex items-center justify-center space-x-2">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-2 rounded-full transition-all ${
                  index === currentSlide ? "bg-white w-8" : "bg-white/50 w-2"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
          <div className="animate-bounce">
            <ChevronDown className="h-8 w-8 text-white" />
          </div>
        </div>
      </section>

      {/* Three Division Cards */}
      <section className="py-0">
        <div className="grid md:grid-cols-3">
          <Link href="/products" className="group relative h-96 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070"
              alt="Automotive Products"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-h3 font-medium mb-2">{t("product_crankshaft_title")}</h3>
              <p className="text-body text-white/90">{currentLang === 'zh' ? '曲轴和凸轮轴' : 'Crankshafts and Camshafts'}</p>
            </div>
          </Link>

          <Link href="/capabilities" className="group relative h-96 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?q=80&w=2070"
              alt="Services"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-h3 font-medium mb-2">{currentLang === 'zh' ? 'OEM和服务' : 'OEM and Services'}</h3>
              <p className="text-body text-white/90">{currentLang === 'zh' ? '开发、原型制作、加工' : 'Development, Prototyping, Machining'}</p>
            </div>
          </Link>

          <a href="#contact" className="group relative h-96 overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2071"
              alt="Performance"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <h3 className="text-h3 font-medium mb-2">{currentLang === 'zh' ? '高性能解决方案' : 'High Performance Solutions'}</h3>
              <p className="text-body text-white/90">{currentLang === 'zh' ? '定制化高性能产品' : 'Custom High Performance Products'}</p>
            </div>
          </a>
        </div>
      </section>

      {/* Statistics Counter */}
      <section className="py-16 bg-red-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div>
              <div className="text-6xl font-light text-white mb-4">25+</div>
              <div className="text-xl text-white/90">{currentLang === 'zh' ? '年经验' : 'Years of Experience'}</div>
            </div>
            <div>
              <div className="text-6xl font-light text-white mb-4">40+</div>
              <div className="text-xl text-white/90">{currentLang === 'zh' ? '服务国家' : 'Countries Served'}</div>
            </div>
            <div>
              <div className="text-xl font-light text-white mb-4">ISO & IATF</div>
              <div className="text-xl text-white/90">{currentLang === 'zh' ? '国际认证质量' : 'Certified Quality'}</div>
              <div className="text-sm text-white/70 mt-2">ISO 9001:2015 | IATF 16949:2016</div>
            </div>
          </div>
        </div>
      </section>

      {/* Institutional Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-h2 font-semibold text-gray-900 mb-6" style={{ lineHeight: '1.30' }}>
                {currentLang === 'zh' ? '创新、技术和信任' : 'Innovation, Technology and Trust'}
                <br />
                <span className="text-red-primary">{currentLang === 'zh' ? '自2002年以来' : 'Since 2002'}</span>
              </h2>
              <p className="text-body-lg text-gray-700 mb-6 font-normal" style={{ lineHeight: '1.60' }}>
                {t("about_desc1")}
              </p>
              <p className="text-body-lg text-gray-700 mb-8 font-normal" style={{ lineHeight: '1.60' }}>
                {t("about_desc2")}
              </p>
              <Link
                href="/about"
                className="btn-primary"
              >
                {currentLang === 'zh' ? '了解更多' : 'Learn More'}
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1565793298595-6a879b1d9492?q=80&w=2071"
                alt="Factory"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Differentials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl border border-gray-200 shadow-[0_18px_40px_rgba(0,0,0,0.12)] overflow-hidden w-full">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-[380px] lg:h-full">
                <img
                  src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1600"
                  alt="Advantages"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/25 to-transparent"></div>
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 lg:px-10 gap-4">
                  <h2 className="text-white font-semibold leading-tight text-4xl lg:text-5xl drop-shadow-lg">
                    {currentLang === 'zh' ? '我们的优势' : 'Our Advantages'}
                  </h2>
                  <p className="text-white/90 text-lg lg:text-xl max-w-2xl leading-relaxed">
                    {currentLang === 'zh'
                      ? '专业团队、严苛质量、先进产线与灵活交付，全面保障产品可靠性。'
                      : 'Expert team, strict quality, advanced lines and agile delivery to ensure reliability.'}
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-8 p-[48px] lg:p-[60px] h-full justify-center">
                <div className="space-y-3 text-center lg:text-left">
                  <h3 className="text-h2 font-semibold text-gray-900" style={{ lineHeight: '1.25' }}>
                    {currentLang === 'zh' ? '我们的优势' : 'Our Advantages'}
                  </h3>
                  <p className="text-body-lg text-gray-700 max-w-3xl leading-relaxed">
                    {currentLang === 'zh'
                      ? '专业团队、严苛质量、先进产线与灵活交付，全面保障产品可靠性。'
                      : 'Expert team, strict quality, advanced lines and agile delivery to ensure reliability.'}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  {[
                    {
                      title: currentLang === 'zh' ? '技术知识' : 'Technical Knowledge',
                      desc: currentLang === 'zh' ? '专业团队与先进研发能力' : 'Professional team with advanced R&D',
                      icon: (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      ),
                    },
                    {
                      title: currentLang === 'zh' ? '质量保证' : 'Quality Assurance',
                      desc: currentLang === 'zh' ? 'ISO与IATF双体系认证' : 'ISO & IATF certified quality',
                      icon: (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                    },
                    {
                      title: currentLang === 'zh' ? '现代化工厂' : 'Modern Factory',
                      desc: currentLang === 'zh' ? '先进设备与坚实工业基础' : 'Advanced equipment and solid base',
                      icon: (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      ),
                    },
                    {
                      title: currentLang === 'zh' ? '敏捷性和多样性' : 'Agility & Versatility',
                      desc: currentLang === 'zh' ? '快速响应与灵活定制服务' : 'Quick response and flexible customization',
                      icon: (
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      ),
                    },
                  ].map((item, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "#FFE8E8", color: "#B11226" }}>
                        {item.icon}
                      </div>
                      <div className="space-y-1">
                        <h4 className="text-h4 font-semibold text-gray-900" style={{ lineHeight: '1.35' }}>
                          {item.title}
                        </h4>
                        <p className="text-body text-gray-700" style={{ lineHeight: '1.60' }}>
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 bg-white">
        <div className="page-wrap">
          <div className="card-shell card-padding">
            <div className="mb-10">
            <p className="text-sm font-semibold text-red-primary mb-3">
              {currentLang === 'zh' ? '服务领域' : 'Service Areas'}
            </p>
            <h2 className="text-h2 font-semibold text-gray-900" style={{ lineHeight: '1.25' }}>
              {currentLang === 'zh' ? '赋能核心行业，助力高质生产' : 'Empowering Core Industries with Excellence'}
            </h2>
          </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: currentLang === 'zh' ? '汽车制造' : 'Automotive',
                  img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1200",
                },
                {
                  title: currentLang === 'zh' ? '船舶制造' : 'Shipbuilding',
                  img: "https://images.unsplash.com/photo-1501630834273-4b5604d2ee31?q=80&w=1200",
                },
                {
                  title: currentLang === 'zh' ? '工业机械' : 'Industrial Machinery',
                  img: "https://images.unsplash.com/photo-1503389152951-9f343605f61e?q=80&w=1200",
                },
                {
                  title: currentLang === 'zh' ? '农业机械' : 'Agricultural Machinery',
                  img: "https://images.unsplash.com/photo-1518183214770-9cffbec72538?q=80&w=1200",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="relative rounded-2xl overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.10)] border border-gray-200 group"
                  style={{ background: "#FFFFFF" }}
                >
                  <div className="relative h-80">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent"></div>
                    <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "#FFFFFF", color: "#B11226" }}>
                      {currentLang === 'zh' ? '可靠 · 高质' : 'Reliable · Quality'}
                    </div>
                    <div className="absolute bottom-6 left-4 right-4">
                      <h3 className="text-2xl font-semibold text-white tracking-tight">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16 bg-white">
        <div className="page-wrap">
          <div className="card-shell card-padding">
            <h2 className="text-h2 font-semibold text-gray-900 text-center mb-4" style={{ lineHeight: '1.30' }}>
              {t("cert_title")}
            </h2>
            <p className="text-body-lg text-gray-700 text-center mb-12 font-normal">
              {t("cert_subtitle")}
            </p>
            <div className="grid md:grid-cols-3 gap-8">
            {certificates.map((cert, idx) => (
              <div
                key={idx}
                className="relative rounded-lg overflow-hidden transition-all duration-300 group hover:-translate-y-1"
                style={{
                  background: "#FFFFFF",
                  border: "1px solid #D1D1D1",
                  boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
                }}
              >
                <div
                  className="h-2"
                  style={{
                    background: "linear-gradient(90deg, #B11226 0%, #c33849 60%, #d75d6e 100%)",
                  }}
                ></div>

                <div
                  className="p-4 border-b relative"
                  style={{
                    borderColor: "#D1D1D1",
                    background: "#F5F5F5",
                  }}
                >
                  <h3
                    className="text-body font-semibold flex items-center gap-2"
                    style={{ color: "#1C1C1C" }}
                  >
                    <span className="text-lg">{cert.icon}</span>
                    {cert.title}
                  </h3>
                </div>

                <div className="p-4 relative" style={{ background: "#FFFFFF" }}>
                  <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(135deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0) 55%)" }}></div>
                  <div
                    className="relative rounded-md overflow-hidden border"
                    style={{ borderColor: "#D1D1D1" }}
                  >
                    <img
                      src={cert.img}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-auto group-hover:scale-[1.02] transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.src = "https://dummyimage.com/1200x1700/edf2f7/7a7a7a&text=Certificate";
                        e.currentTarget.onerror = null;
                      }}
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs" style={{ color: "#7A7A7A" }}>
                    <span className="uppercase tracking-[0.12em]" style={{ color: "#7A7A7A" }}>Quality</span>
                    <span className="h-px w-16" style={{ background: "#D1D1D1" }}></span>
                    <span className="uppercase tracking-[0.12em]" style={{ color: "#B11226" }}>Certified</span>
                  </div>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-100">
        <div className="page-wrap">
          <div className="card-shell card-padding">
            <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-h2 font-semibold text-gray-900 mb-6" style={{ lineHeight: '1.30' }}>
                {t("contact_title")}
              </h2>
              <p className="text-body-lg text-gray-700 mb-12 font-normal" style={{ lineHeight: '1.60' }}>
                {t("contact_desc")}
              </p>
              
              <div className="space-y-0">
                <div className="border-t border-b border-gray-300 py-4 first:border-t-0">
                  <div className="font-medium text-gray-900 mb-2 text-body">{t("footer_phone")}</div>
                  <div className="font-normal text-body text-gray-700">0719-5213541 / 13636215318</div>
                </div>
                <div className="border-b border-gray-300 py-4">
                  <div className="font-medium text-gray-900 mb-2 text-body">{t("footer_email")}</div>
                  <div className="font-normal text-body text-gray-700">dongfaquzhou@163.com</div>
                </div>
                <div className="border-b border-gray-300 py-4">
                  <div className="font-medium text-gray-900 mb-2 text-body">{currentLang === 'zh' ? '工作时间' : 'Hours'}</div>
                  <div className="font-normal text-body text-gray-700">{currentLang === 'zh' ? '24小时' : '24/7'}</div>
                </div>
                <div className="border-b border-gray-300 py-4">
                  <div className="font-medium text-gray-900 mb-2 text-body">{currentLang === 'zh' ? '地址' : 'Address'}</div>
                  <div className="font-normal text-body text-gray-700">{currentLang === 'zh' ? '中国湖北省十堰市丹江口市右岸新城区水都大道6号' : 'No. 6 Shuidu Avenue, Youan New District, Danjiangkou, Shiyan, Hubei, China'}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-xl p-10 border border-gray-300">
              <div className="mb-8 pb-6 border-b border-gray-300">
                <h3 className="text-h3 font-medium text-gray-900" style={{ lineHeight: '1.35' }}>{t("contact_form_title")}</h3>
              </div>
              <form className="space-y-0">
                <div className="pb-4 border-b border-gray-300 last:border-b-0 last:pb-0">
                  <input
                    type="text"
                    className="input-field w-full text-gray-900 placeholder-gray-500 bg-white"
                    placeholder={t("contact_name_placeholder")}
                  />
                </div>

                <div className="pt-4 pb-4 border-b border-gray-300 last:border-b-0 last:pb-0">
                  <input
                    type="text"
                    className="input-field w-full text-gray-900 placeholder-gray-500 bg-white"
                    placeholder={t("contact_company_placeholder")}
                  />
                </div>

                <div className="pt-4 pb-4 border-b border-gray-300 last:border-b-0 last:pb-0">
                  <input
                    type="email"
                    className="input-field w-full text-gray-900 placeholder-gray-500 bg-white"
                    placeholder={t("contact_email_placeholder")}
                  />
                </div>

                <div className="pt-4 pb-4 border-b border-gray-300 last:border-b-0 last:pb-0">
                  <textarea
                    rows={4}
                    className="w-full text-body font-normal border border-gray-300 rounded-4 px-4 py-3 text-gray-900 placeholder-gray-500 focus:ring-2 focus:ring-red-primary focus:border-transparent transition-all resize-none bg-white"
                    style={{ minHeight: '120px' }}
                    placeholder={t("contact_project_placeholder")}
                  ></textarea>
                </div>

                <div className="pt-8">
                  <button
                    type="submit"
                    className="btn-primary w-full"
                  >
                    {t("contact_submit")}
                  </button>
                </div>
              </form>
            </div>
          </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <SiteFooter />
    </div>
  );
}

