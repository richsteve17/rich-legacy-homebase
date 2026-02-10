import React, { createContext, useContext, useState } from "react";
import { publicTranslations, PublicLanguage, getPublicTranslation } from "@shared/i18n";

interface LanguageContextType {
  language: PublicLanguage;
  setLanguage: (lang: PublicLanguage) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<PublicLanguage>("es");

  const t = (key: string): string => {
    return getPublicTranslation(language, key);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}
