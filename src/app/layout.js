import "./globals.css";
import Navigation from "@/components/navigation/Navigation";
import LanguageProvider from "@/providers/LanguageProvider";
import EmotionProvider from "@/providers/EmotionProvider";

export const metadata = {
  title: '스크린 프레스',
  description: '스크린 프레스는 스크린에 투사되는 이미지를 퍼블리싱 하는 사이트 입니다. 스크린 프레스는 매년 주제를 바탕으로 기획된 온라인 스크리닝을 진행하며 작업을 이해할 수 있는 다양한 도구들을 함께 업로드할 예정입니다.',
  openGraph: {
    title: '스크린 프레스',
    description: '스크린 프레스는 스크린에 투사되는 이미지를 퍼블리싱 하는 사이트 입니다.',
    type: 'website',
  },
  alternates: {
    languages: {
      'ko': '/',
      'en': '/en',
    },
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <EmotionProvider>
          <LanguageProvider>
            <Navigation />
            {children}
          </LanguageProvider>
        </EmotionProvider>
      </body>
    </html>
  );
}
