/**
 * 현재 날짜가 시작일과 종료일 사이에 있는지 확인
 * @param {string|Date} startAt - 시작일
 * @param {string|Date} endAt - 종료일
 * @returns {boolean} 현재 날짜가 범위 내에 있으면 true
 */
export function isCurrentlyActive(startAt, endAt) {
  if (!startAt && !endAt) return false;

  const now = new Date();
  now.setHours(0, 0, 0, 0); // 시간을 00:00:00으로 설정

  const start = startAt ? new Date(startAt) : null;
  const end = endAt ? new Date(endAt) : null;

  if (start) start.setHours(0, 0, 0, 0);
  if (end) end.setHours(23, 59, 59, 999); // 종료일은 하루 끝까지 포함

  // 시작일만 있는 경우: 시작일 이후인지 확인
  if (start && !end) {
    return now >= start;
  }

  // 종료일만 있는 경우: 종료일 이전인지 확인
  if (!start && end) {
    return now <= end;
  }

  // 둘 다 있는 경우: 범위 내에 있는지 확인
  return now >= start && now <= end;
}

