'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useLanguage, getLocalizedPath } from '@/hooks/useLanguage';
import * as S from '@/style/navigation/navigation.style';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const language = useLanguage();

  const handleLanguageSwitch = () => {
    const targetLang = language === 'ko' ? 'en' : 'ko';
    const newPath = getLocalizedPath(targetLang, pathname);
    router.push(newPath);
  };

  return (
    <S.LanguageSwitcher
      onClick={handleLanguageSwitch}
      aria-label="언어 전환"
    >
      {language === 'ko' ? 'EN' : 'ㅎㄱ'}
    </S.LanguageSwitcher>
  );
}
