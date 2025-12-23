 "use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";
import LanguageSwitcher from "@/react-app/components/LanguageSwitcher";

export default function NavBar() {
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: t("nav_home"), href: "/#home" },
    { label: t("nav_about"), href: "/about" },
    { label: t("nav_products"), href: "/products" },
    { label: t("nav_capabilities"), href: "/capabilities" },
    { label: t("nav_warranty"), href: "/warranty" },
    { label: t("nav_contact"), href: "/#contact" },
  ];

  const renderLink = (link: (typeof navLinks)[number]) => (
    <Link
      key={link.label}
      href={link.href}
      className="text-body font-medium text-gray-900 hover:text-red-primary transition-colors"
    >
      {link.label}
    </Link>
  );

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-lg" : "bg-white/95"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="flex items-center space-x-2 hover:opacity-80 transition-opacity">
            <img
              src="https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/%E6%88%AA%E5%B1%8F2025-12-08-10.25.38.png"
              alt="DJK DONGFA Logo"
              className="h-12 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map(renderLink)}
            <LanguageSwitcher scrolled={true} />
            <a href="tel:0719-5213541" className="flex items-center text-gray-900 hover:text-red-primary transition-colors">
              <Phone className="h-5 w-5" />
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6 text-gray-700" />
            ) : (
              <Menu className="h-6 w-6 text-gray-900" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block px-3 py-2 text-body font-medium text-gray-900 hover:text-red-primary transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-3 py-2">
              <LanguageSwitcher scrolled={true} />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

