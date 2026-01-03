'use client';

import useLanguageStore from '@/store/useLanguageStore';

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguageStore();

  return (
    <button
      onClick={toggleLanguage}
      aria-label="언어 전환"
    >
      {language === 'ko' ? 'EN' : 'ㅎㄱ'}
    </button>
  );
}

