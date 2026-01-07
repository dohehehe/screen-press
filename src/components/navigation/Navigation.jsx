'use client';

import { useEffect, useState } from 'react';
import LanguageSwitcher from '@/components/navigation/LanguageSwitcher';
import * as S from '@/style/navigation/navigation.style';
import Link from 'next/link';
import Image from 'next/image';
import { usePublishing } from '@/hooks/usePublishing';
import { useLanguage } from '@/hooks/useLanguage';
import { useRouter, usePathname } from 'next/navigation';
import { isCurrentlyActive } from '@/util/dateUtils';

function Navigation() {
  const { publishingsByYear, loading, fetchAll } = usePublishing();
  const language = useLanguage();
  const router = useRouter();
  const pathname = usePathname();
  const [isNavOpen, setIsNavOpen] = useState(false);

  // 언어별 경로 prefix
  const langPrefix = language === 'en' ? '/en' : '';

  // 정확히 /publishing 또는 /en/publishing 경로인지 확인
  const isPublishingPage = pathname === '/publishing' || pathname === '/en/publishing';

  // /admin 경로인지 확인
  const isAdminPage = pathname.startsWith('/admin');

  const handleMobileLogoClick = () => {
    if (isNavOpen) {
      // 네비게이션이 열려있으면 홈으로 이동
      router.push(langPrefix || '/');
    } else {
      // 네비게이션이 닫혀있으면 열기
      setIsNavOpen(true);
    }
  };

  const handleCloseNav = () => {
    setIsNavOpen(false);
  };

  // 라우터 변경 시 네비게이션 닫기
  useEffect(() => {
    setIsNavOpen(false);
  }, [pathname]);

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
    <>
      {/* 모바일/태블릿용 로고 - 닫혀있으면 열기, 열려있으면 홈으로 이동 */}
      <S.MobileLogo onClick={handleMobileLogoClick}>
        <Image src="/favicon.ico" alt="logo" width={117} height={80} preload={true} style={{ objectFit: "contain" }} />
      </S.MobileLogo>

      <S.NavigationWrapper $isOpen={isNavOpen}>
        <S.NavigationContainer>
          {/* 데스크톱용 로고 */}
          <S.NavigationIcon>
            <Link href={langPrefix || '/'}>
              <Image src="/favicon.ico" alt="logo" width={117} height={80} preload={true} style={{ objectFit: "contain" }} />
            </Link>
          </S.NavigationIcon>

          <S.NavigationList $isHidden={isAdminPage}>
            <S.NavigationItem>
              <Link href={`${langPrefix}/info`}>
                {language === 'ko' ? '스크린 프레스' : 'Screen Press'}
              </Link>
            </S.NavigationItem>

            <S.NavigationItem>
              <Link href={`${langPrefix}/publishing`}>
                {language === 'ko' ? '퍼블리싱' : 'Publishing'}
              </Link>
              {!loading && publishingsByYear && sortedYears.length > 0 && (
                <>
                  {sortedYears.map((year) => (
                    <S.NavigationYear key={year} $language={language} $isVisible={isPublishingPage}>
                      {language === 'ko' ? year : year}
                      {publishingsByYear[year].map((item) => {
                        const title = language === 'ko'
                          ? (item.ko_title || item.en_title || '제목 없음')
                          : (item.en_title || item.ko_title || 'No title');
                        const isActive = isCurrentlyActive(item.start_at, item.end_at);
                        return (
                          <S.NavigationYearItem key={item.id} $language={language} $isActive={isActive} >
                            <Link href={`${langPrefix}/publishing/${item.id}`}>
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

        <S.MobileNavigationButton onClick={handleCloseNav}>
          <svg width="19px" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="0.646447" y1="20.6464" x2="20.6464" y2="0.646446" stroke="black"></line><line x1="1.35355" y1="0.646447" x2="21.3536" y2="20.6464" stroke="black"></line></svg>
        </S.MobileNavigationButton>
      </S.NavigationWrapper>
    </>
  );
}

export default Navigation;
