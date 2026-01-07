// 동적 메타데이터는 generateMetadata로 처리할 수 있음
// 현재는 상위 layout의 메타데이터 상속

export default function PublishingItemLayout({ children }) {
  return (
    <>
      {children}
    </>
  );
}
