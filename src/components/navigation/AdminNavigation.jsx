import * as S from '@/style/navigation/navigation.style';
import Link from 'next/link';

function AdminNavigation() {
  return (
    <S.NavigationContainer style={{ marginTop: '170px' }}>
      <S.NavigationList>
        <S.NavigationItem>
          <Link href="/admin/home">홈</Link>
        </S.NavigationItem>
        <S.NavigationItem $isHidden={true}>
          <Link href="/admin/board">보드</Link>
        </S.NavigationItem>
        <S.NavigationItem>
          <Link href="/admin/info">정보</Link>
        </S.NavigationItem>
        <S.NavigationItem>
          <Link href="/admin/notice">공지</Link>
        </S.NavigationItem>
        <S.NavigationItem>
          <Link href="/admin/publishing">퍼블리싱</Link>
        </S.NavigationItem>
      </S.NavigationList>
    </S.NavigationContainer>
  );
}

export default AdminNavigation;