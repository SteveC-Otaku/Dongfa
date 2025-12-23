"use client";
import { ReactNode } from "react";
import { LanguageProvider } from "@/react-app/context/LanguageContext";

export default function Providers({ children }: { children: ReactNode }) {
  return <LanguageProvider>{children}</LanguageProvider>;
}




