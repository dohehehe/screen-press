import AdminNavigation from "@/components/navigation/AdminNavigation";
import * as S from '@/style/admin/adminTable.style';

export default function AdminLayout({ children }) {
  return (
    <>
      <AdminNavigation />
      <S.ContainerWrapper>
        {children}
      </S.ContainerWrapper>
    </>
  );
}
