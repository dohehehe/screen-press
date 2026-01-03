'use client';

import { useEffect, useRef } from 'react';
import useLanguageStore from '@/store/useLanguageStore';
import { useMetadata, defaultMetadata } from '@/hooks/useMetadata';

/**
 * 브라우저 언어를 감지하여 'ko' 또는 'en' 반환
 * 한국어(ko, ko-KR 등)면 'ko', 그 외는 'en'
 */
function detectBrowserLanguage() {
  if (typeof window === 'undefined') return 'ko';
  const browserLang = navigator.language || navigator.languages?.[0] || 'en';
  return browserLang.toLowerCase().startsWith('ko') ? 'ko' : 'en';
}

export default function LanguageProvider({ children }) {
  const { language, setLanguage } = useLanguageStore();
  const hasInitialized = useRef(false);

  // 기본 메타데이터 적용
  useMetadata(defaultMetadata);

  useEffect(() => {
    // 초기 마운트 시에만 브라우저 언어 감지
    if (!hasInitialized.current) {
      hasInitialized.current = true;

      // localStorage에 저장된 언어가 없으면 브라우저 언어로 설정
      // zustand persist는 JSON 형태로 저장하므로 파싱 필요
      try {
        const stored = localStorage.getItem('language-storage');
        if (!stored) {
          // localStorage에 값이 없으면 브라우저 언어로 설정
          const detectedLang = detectBrowserLanguage();
          setLanguage(detectedLang);
        }
      } catch (error) {
        // localStorage 접근 실패 시 브라우저 언어로 설정
        const detectedLang = detectBrowserLanguage();
        setLanguage(detectedLang);
      }
    }

    // html 태그의 lang 속성 업데이트
    document.documentElement.lang = language;
  }, [language, setLanguage]);

  return <>{children}</>;
}

