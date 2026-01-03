import { Metadata } from '@/hooks/useMetadata';

// 페이지별 메타데이터 정의
const publishingMetadata = {
  ko: {
    title: '퍼블리싱 - 스크린 프레스',
    description: '스크린 프레스의 퍼블리싱 작업들을 확인하세요.',
  },
  en: {
    title: 'Publishing - Screen Press',
    description: 'Browse publishing works from Screen Press.',
  },
};

export default function Publishing() {
  return (
    <>
      <Metadata metadata={publishingMetadata} />
      {/* 페이지 내용 */}
    </>
  );
}
