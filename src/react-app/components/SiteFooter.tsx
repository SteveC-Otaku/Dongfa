 "use client";
import Link from "next/link";
import { useTranslation } from "@/react-app/i18n/translations";
import { useLanguage } from "@/react-app/context/LanguageContext";

export default function SiteFooter() {
  const { currentLang } = useLanguage();
  const t = useTranslation(currentLang);

  return (
    <footer className="bg-red-600 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-10 mb-8">
          <div className="md:max-w-sm">
            <div className="mb-4">
              <img
                src="https://mocha-cdn.com/019afb8a-7439-7993-b84a-454d32a240a2/%E6%88%AA%E5%B1%8F2025-12-08-10.25.38.png"
                alt="DJK DONGFA Logo"
                className="h-12 w-auto"
              />
            </div>
            <p className="text-white text-lg font-medium mb-2">{t("company_name")}</p>
            <p className="text-white/80 text-sm leading-relaxed font-light">
              {t("footer_tagline")}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:gap-12 gap-8 md:justify-end md:text-right md:items-start">
            <div>
              <h4 className="font-semibold mb-4 text-white">{t("footer_quicklinks")}</h4>
              <ul className="space-y-2 text-sm text-white/80 font-light">
                <li><Link href="/#home" className="hover:text-white transition-colors">{t("nav_home")}</Link></li>
                <li><Link href="/about" className="hover:text-white transition-colors">{t("nav_about")}</Link></li>
                <li><Link href="/products" className="hover:text-white transition-colors">{t("nav_products")}</Link></li>
                <li><Link href="/capabilities" className="hover:text-white transition-colors">{t("nav_capabilities")}</Link></li>
                <li><Link href="/warranty" className="hover:text-white transition-colors">{t("nav_warranty")}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">{t("footer_contact_info")}</h4>
              <ul className="space-y-2 text-sm text-white/80 font-light">
                <li>0719-5213541 / 13636215318</li>
                <li>dongfaquzhou@163.com</li>
                <li>WeChat: 13636215318</li>
                <li>WhatsApp: +86 13636215318</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-sm text-white/70 font-light">
          <p>© 2024 {t("company_name")}. {t("footer_rights")}</p>
        </div>
      </div>
    </footer>
  );
}

