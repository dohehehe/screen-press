'use client';

import { useRouter } from 'next/navigation';
import * as S from '@/style/admin/adminTable.style';

function AdminTable({ headers, data, onToggle, basePath }) {
  const router = useRouter();

  const handleRowClick = (item) => {
    if (basePath) {
      router.push(`${basePath}/${item.id}`);
    }
  };

  const renderCell = (key, value, item) => {
    if (key === 'public') {
      return (
        <S.Checkbox
          type="checkbox"
          checked={!!value}
          onChange={() => onToggle?.(item.id, 'public', !value)}
          onClick={(e) => e.stopPropagation()}
          readOnly={!onToggle}
        />
      );
    }
    return value ?? '-';
  };

  return (
    <S.TableContainer>
      <S.Table>
        <S.TableHeader>
          <S.TableRow>
            {headers.map((header) => (
              <S.TableHeaderCell key={header.key}>
                {header.label}
              </S.TableHeaderCell>
            ))}
          </S.TableRow>
        </S.TableHeader>
        <S.TableBody>
          {data.map((item) => (
            <S.TableRow
              key={item.id}
              onClick={() => handleRowClick(item)}
              $clickable={!!basePath}
            >
              {headers.map((header) => (
                <S.TableCell key={header.key}>
                  {renderCell(header.key, item[header.key], item)}
                </S.TableCell>
              ))}
            </S.TableRow>
          ))}
        </S.TableBody>
      </S.Table>
    </S.TableContainer>
  );
}

export default AdminTable;