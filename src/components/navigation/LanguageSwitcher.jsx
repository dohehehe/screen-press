'use client';

import useLanguageStore from '@/store/useLanguageStore';
import { useLanguage } from '@/hooks/useLanguage';
import * as S from '@/style/navigation/navigation.style';

export default function LanguageSwitcher() {
  const { toggleLanguage } = useLanguageStore();
  const language = useLanguage();

  return (
    <S.LanguageSwitcher
      onClick={toggleLanguage}
      aria-label="언어 전환"
    >
      {language === 'ko' ? 'EN' : 'ㅎㄱ'}
    </S.LanguageSwitcher>
  );
}

