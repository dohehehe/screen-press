import { NextResponse } from 'next/server';

const SUPPORTED_LOCALES = ['ko', 'en'];
const DEFAULT_LOCALE = 'ko';

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // 정적 파일, API, _next 경로는 무시
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') // 정적 파일 (.ico, .png 등)
  ) {
    return NextResponse.next();
  }

  // URL에서 언어 감지
  const isEnglishPath = pathname.startsWith('/en');
  const locale = isEnglishPath ? 'en' : 'ko';

  // 응답에 언어 정보를 헤더로 전달 (클라이언트에서 사용)
  const response = NextResponse.next();
  response.headers.set('x-locale', locale);

  // 쿠키에 언어 저장
  response.cookies.set('locale', locale, {
    path: '/',
    maxAge: 60 * 60 * 24 * 365, // 1년
  });

  return response;
}

export const config = {
  matcher: [
    // 모든 경로에 적용 (정적 파일 제외)
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};

