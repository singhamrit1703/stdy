import type { Day } from "../../../services/dayService";

interface CalendarCellProps {
  day: number | null;
  currentDate: Date;
  days: Day[];
  selectedDate: Date | null;
  onSelect: (date: Date) => void;
}

function CalendarCell({
  day,
  currentDate,
  days,
  selectedDate,
  onSelect,
}: CalendarCellProps) {
  if (day === null) {
    return <div className="aspect-square" />;
  }

  const today = new Date();

  const cellDate = new Date(
    currentDate.getFullYear(),
    currentDate.getMonth(),
    day
  );

  const isToday =
    today.getDate() === day &&
    today.getMonth() === currentDate.getMonth() &&
    today.getFullYear() === currentDate.getFullYear();

  const studyDay = days.find((d) => {
    const date = new Date(d.date);

    return (
      date.getDate() === day &&
      date.getMonth() === currentDate.getMonth() &&
      date.getFullYear() === currentDate.getFullYear()
    );
  });

  const isSelected =
    selectedDate !== null &&
    selectedDate.getDate() === day &&
    selectedDate.getMonth() === currentDate.getMonth() &&
    selectedDate.getFullYear() === currentDate.getFullYear();

  let statusClasses =
    "border-zinc-800 bg-zinc-900 text-zinc-300 hover:border-zinc-700";

  if (studyDay) {
    switch (studyDay.status) {
      case "COMPLETED":
        statusClasses =
          "border-green-600 bg-green-950/40 text-green-200 hover:border-green-500";
        break;

      case "ACTIVE":
        statusClasses =
          "border-blue-600 bg-blue-950/40 text-blue-200 hover:border-blue-500";
        break;

      case "SKIPPED":
        statusClasses =
          "border-red-600 bg-red-950/40 text-red-200 hover:border-red-500";
        break;
    }
  }

  if (isToday) {
    statusClasses = "border-yellow-500 bg-yellow-500/20 text-yellow-100";
  }

  if (isSelected) {
    statusClasses = "border-2 border-blue-500 bg-blue-600 text-white";
  }

  return (
    <button
      onClick={() => onSelect(cellDate)}
      className={`aspect-square rounded-xl border transition-all duration-200 ${statusClasses}`}
    >
      <div className="flex h-full flex-col items-center justify-center gap-2">
        <span className="text-base font-semibold">{day}</span>

        {studyDay && (
          <div
            className={`h-2.5 w-2.5 rounded-full ${
              studyDay.status === "COMPLETED"
                ? "bg-green-400"
                : studyDay.status === "ACTIVE"
                ? "bg-blue-400"
                : "bg-red-400"
            }`}
          />
        )}
      </div>
    </button>
  );
}

export default CalendarCell;