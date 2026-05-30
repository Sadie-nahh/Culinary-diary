import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language, translations, TranslationKey } from '../lib/i18n';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextType>({ 
  language: 'vi', 
  toggleLanguage: () => {},
  t: () => ''
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    // Khởi tạo ngôn ngữ từ dỗ nhớ (mặc định Tiếng Việt)
    const saved = localStorage.getItem('language');
    return (saved === 'en' || saved === 'vi') ? saved : 'vi';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'vi' ? 'en' : 'vi');
  };

  // Hàm dịch đa ngôn ngữ
  const t = (key: TranslationKey): string => {
    const keys = key.split('.');
    let value: Record<string, unknown> = translations[language] as Record<string, unknown>;
    for (const k of keys) {
      if (value[k] === undefined) return key;
      value = value[k] as Record<string, unknown>;
    }
    return value as unknown as string;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
