/**
 * 미디어 쿼리 헬퍼
 * globals.css의 --breakpoint-* 변수와 동기화 필요
 * 
 * 사용법:
 * import { media } from '@/style/media';
 * 
 * ${media.mobile} { ... }
 */

// globals.css의 --breakpoint-mobile: 768px와 동기화
const MOBILE = '768px';
// globals.css의 --breakpoint-desktop: 1024px와 동기화
const DESKTOP = '1024px';

export const media = {
  mobile: `@media (max-width: ${MOBILE})`,
  desktop: `@media (min-width: ${DESKTOP})`,
  tablet: `@media (max-width: ${parseInt(DESKTOP) - 1}px)`,
};

