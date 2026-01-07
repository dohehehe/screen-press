'use client';

import { useEffect, useCallback } from 'react';
import { usePublishing } from '@/hooks/usePublishing';
import AdminTable from '@/components/admin/AdminTable';

const headers = [
  { key: 'year', label: '연도' },
  { key: 'public', label: '공개' },
  { key: 'ko_title', label: '제목' },
  { key: 'start_at', label: '시작일' },
  { key: 'end_at', label: '종료일' },
];

function AdminPublishingPage() {
  const { publishings, loading, error, fetchAll, update } = usePublishing();

  useEffect(() => {
    fetchAll({
      publicOnly: false,
      orderBy: 'start_at',
      ascending: false
    });
  }, [fetchAll]);

  const handleToggle = useCallback(async (id, field, value) => {
    await update(id, { [field]: value });
  }, [update]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <AdminTable
      headers={headers}
      data={publishings || []}
      onToggle={handleToggle}
      basePath="/admin/publishing"
    />
  );
}

export default AdminPublishingPage;
