import "./globals.css";

export const metadata = {
  title: "스크린 프레스",
  description: "스크린 프레스는 스크린에 투사되는 이미지를 퍼블리싱 하는 사이트 입니다. 스크린 프레스는 매년 주제를 바탕으로 기획된 온라인 스크리닝을 진행하며 작업을 이해할 수 있는 다양한 도구들을 함께 업로드할 예정입니다. 장기적으로는 당해 주제를 다룬 책을 출판하는 것, 작품 프로덕션을 지원하는 것, 그리고 오프라인 공간을 운영하는 것을 계획하고 있습니다.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        {children}
      </body>
    </html>
  );
}
