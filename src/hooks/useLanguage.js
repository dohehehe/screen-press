'use client';

import { usePathname } from 'next/navigation';

/**
 * URL 기반 언어 감지 훅
 * /en/* 경로면 'en', 그 외는 'ko'
 * 
 * @returns {string} 'ko' | 'en'
 */
export function useLanguage() {
  const pathname = usePathname();
  
  // URL 경로에서 언어 감지
  const isEnglish = pathname?.startsWith('/en');
  return isEnglish ? 'en' : 'ko';
}

/**
 * 현재 경로를 다른 언어 경로로 변환
 * @param {string} targetLang - 목표 언어 ('ko' | 'en')
 * @param {string} currentPath - 현재 경로
 * @returns {string} 변환된 경로
 */
export function getLocalizedPath(targetLang, currentPath) {
  if (targetLang === 'en') {
    // 한국어 → 영어: /en prefix 추가
    if (currentPath.startsWith('/en')) {
      return currentPath; // 이미 영어 경로
    }
    return `/en${currentPath === '/' ? '' : currentPath}`;
  } else {
    // 영어 → 한국어: /en prefix 제거
    if (currentPath.startsWith('/en')) {
      const path = currentPath.replace(/^\/en/, '') || '/';
      return path;
    }
    return currentPath; // 이미 한국어 경로
  }
}
