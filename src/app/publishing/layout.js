export const metadata = {
  title: '퍼블리싱 - 스크린 프레스',
  description: '스크린 프레스의 퍼블리싱 작업들을 확인하세요.',
  openGraph: {
    title: '퍼블리싱 - 스크린 프레스',
    description: '스크린 프레스의 퍼블리싱 작업들을 확인하세요.',
  },
  alternates: {
    languages: {
      'ko': '/publishing',
      'en': '/en/publishing',
    },
  },
};

export default function PublishingLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}
