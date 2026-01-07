export const metadata = {
  title: '스크린 프레스 - 소개',
  description: '스크린 프레스는 스크린에 투사되는 이미지를 퍼블리싱 하는 사이트 입니다.',
  openGraph: {
    title: '스크린 프레스 - 소개',
    description: '스크린 프레스는 스크린에 투사되는 이미지를 퍼블리싱 하는 사이트 입니다.',
  },
  alternates: {
    languages: {
      'ko': '/info',
      'en': '/en/info',
    },
  },
};

export default function InfoLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}
