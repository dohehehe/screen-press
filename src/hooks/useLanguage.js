'use client';

import { useState, useEffect } from 'react';
import useLanguageStore from '@/store/useLanguageStore';

/**
 * 언어를 안전하게 사용하는 훅
 * 서버와 클라이언트 렌더링 일치를 보장
 * 
 * @returns {string} 'ko' | 'en' - 마운트 전에는 항상 'ko', 마운트 후에는 실제 언어
 */
export function useLanguage() {
  const { language } = useLanguageStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // 서버와 클라이언트 초기 렌더링 일치를 위해 기본값 'ko' 사용
  return mounted ? language : 'ko';
}

