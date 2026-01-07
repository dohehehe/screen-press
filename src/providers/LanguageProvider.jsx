'use client';

import { useEffect } from 'react';
import { useLanguage } from '@/hooks/useLanguage';

export default function LanguageProvider({ children }) {
  const language = useLanguage();

  // HTML lang 속성 업데이트
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <>{children}</>;
}
