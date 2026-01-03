'use client';

import { useEffect } from 'react';
import LanguageSwitcher from '@/components/navigation/LanguageSwitcher';
import * as S from '@/style/navigation/navigation.style';
import Link from 'next/link';
import Image from 'next/image';
import { usePublishing } from '@/hooks/usePublishing';
import useLanguageStore from '@/store/useLanguageStore';

function Navigation() {
  const { publishingsByYear, loading, fetchAll } = usePublishing();
  const { language } = useLanguageStore();

  useEffect(() => {
    fetchAll({ publicOnly: true });
  }, [fetchAll]);

  // year를 내림차순으로 정렬 (최신년도가 먼저)
  const sortedYears = publishingsByYear
    ? Object.keys(publishingsByYear).sort((a, b) => {
      // 숫자로 변환하여 비교 (기타는 맨 뒤로)
      if (a === '기타') return 1;
      if (b === '기타') return -1;
      return parseInt(b) - parseInt(a);
    })
    : [];

  return (
    <S.NavigationWrapper>
      <S.NavigationContainer>
        <S.NavigationIcon>
          <Link href="/">
            <Image src="/favicon.ico" alt="logo" width={100} height={100} />
          </Link>
        </S.NavigationIcon>

        <S.NavigationList>
          <S.NavigationItem>
            <Link href="/info">
              {language === 'ko' ? '스크린 프레스' : 'Screen Press'}
            </Link>
          </S.NavigationItem>

          <S.NavigationItem>
            <Link href="/publishing">
              {language === 'ko' ? '퍼블리싱' : 'Publishing'}
            </Link>
            {!loading && publishingsByYear && sortedYears.length > 0 && (
              <>
                {sortedYears.map((year) => (
                  <S.NavigationYear key={year}>
                    {year}
                    {publishingsByYear[year].map((item) => {
                      const title = language === 'ko'
                        ? (item.ko_title || item.en_title || '제목 없음')
                        : (item.en_title || item.ko_title || 'No title');
                      return (
                        <S.NavigationYearItem key={item.id}>
                          <Link href={`/publishing/${item.id}`}>
                            {title}
                          </Link>
                        </S.NavigationYearItem>
                      );
                    })}
                  </S.NavigationYear>
                ))}
              </>
            )}
          </S.NavigationItem>
        </S.NavigationList>

        <LanguageSwitcher />
      </S.NavigationContainer>
    </S.NavigationWrapper>
  );
}

export default Navigation;