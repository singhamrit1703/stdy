export function getDaysInMonth(
  year: number,
  month: number
) {
  return new Date(year, month + 1, 0).getDate();
}

export function getFirstDayOfMonth(
  year: number,
  month: number
) {
  return new Date(year, month, 1).getDay();
}

export function buildCalendar(
  year: number,
  month: number
) {
  const totalDays = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);

  const cells: (number | null)[] = [];

  for (let i = 0; i < firstDay; i++) {
    cells.push(null);
  }

  for (let day = 1; day <= totalDays; day++) {
    cells.push(day);
  }

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  return cells;
}