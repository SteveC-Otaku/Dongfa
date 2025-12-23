 "use client";
import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Language } from "@/react-app/i18n/translations";

interface LanguageContextType {
  currentLang: Language;
  setCurrentLang: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    // Try to get language from localStorage, default to "zh"
    const savedLang = localStorage.getItem("app-language");
    return (savedLang as Language) || "zh";
  });

  useEffect(() => {
    // Save language to localStorage whenever it changes
    localStorage.setItem("app-language", currentLang);
  }, [currentLang]);

  return (
    <LanguageContext.Provider value={{ currentLang, setCurrentLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
