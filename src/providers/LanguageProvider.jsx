'use client';

import { useEffect } from 'react';
import useLanguageStore from '@/store/useLanguageStore';
import { useMetadata, defaultMetadata } from '@/hooks/useMetadata';

export default function LanguageProvider({ children }) {
  const { language } = useLanguageStore();

  // 기본 메타데이터 적용
  useMetadata(defaultMetadata);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return <>{children}</>;
}

