import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { Day } from "../../services/dayService";
import { buildCalendar } from "../journey/calendar/calendarUtils";
import Card from "../ui/Card";

interface MiniCalendarCardProps {
  days: Day[];
}

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const weekDays = ["S", "M", "T", "W", "T", "F", "S"];

function MiniCalendarCard({ days }: MiniCalendarCardProps) {
  const navigate = useNavigate();
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const cells = useMemo(
    () => buildCalendar(currentDate.getFullYear(), currentDate.getMonth()),
    [currentDate]
  );

  function previousMonth() {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1)
    );
  }

  function nextMonth() {
    setCurrentDate(
      new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1)
    );
  }

  function hasStudyDay(day: number) {
    return days.some((d) => {
      const date = new Date(d.date);
      return (
        date.getDate() === day &&
        date.getMonth() === currentDate.getMonth() &&
        date.getFullYear() === currentDate.getFullYear()
      );
    });
  }

  function isToday(day: number) {
    return (
      today.getDate() === day &&
      today.getMonth() === currentDate.getMonth() &&
      today.getFullYear() === currentDate.getFullYear()
    );
  }

  return (
    <Card>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-white">
          {months[currentDate.getMonth()]} {currentDate.getFullYear()}
        </p>

        <div className="flex items-center gap-1">
          <button
            onClick={previousMonth}
            className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            onClick={nextMonth}
            className="rounded p-1 text-zinc-400 hover:bg-zinc-800 hover:text-white"
          >
            <ChevronRight size={14} />
          </button>
          <button
            onClick={() => navigate("/journey")}
            className="ml-2 text-xs font-medium text-blue-400 hover:underline"
          >
            Full view
          </button>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-1">
        {weekDays.map((d, i) => (
          <div key={i} className="text-center text-xs text-zinc-600">
            {d}
          </div>
        ))}

        {cells.map((day, index) => (
          <div
            key={index}
            onClick={() => day && navigate("/journey")}
            className={`flex aspect-square cursor-pointer items-center justify-center rounded-md text-xs ${
              day === null
                ? ""
                : isToday(day)
                ? "bg-blue-600 font-semibold text-white"
                : hasStudyDay(day)
                ? "bg-green-500/15 text-green-300"
                : "text-zinc-400 hover:bg-zinc-800"
            }`}
          >
            {day}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-4 text-xs text-zinc-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-green-400" /> Studied
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-blue-500" /> Today
        </span>
      </div>
    </Card>
  );
}

export default MiniCalendarCard;