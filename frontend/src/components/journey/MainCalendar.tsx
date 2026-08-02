import { useMemo, useState } from "react";

import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type { Day } from "../../services/dayService";

import CalendarCell from "./calendar/CalendarCell";
import CalendarLegend from "./calendar/CalendarLegend";
import { buildCalendar } from "./calendar/calendarUtils";

interface MainCalendarProps {
  days: Day[];
  selectedDate: Date | null; // ✅ Changed from selectedDay
  onSelect: (date: Date) => void; // ✅ Changed from onSelect: (day: Day) => void
}

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const weekDays = [
  "Sun",
  "Mon",
  "Tue",
  "Wed",
  "Thu",
  "Fri",
  "Sat",
];

function MainCalendar({
  days,
  selectedDate, // ✅ Changed from selectedDay
  onSelect, // ✅ Changed from onSelect
}: MainCalendarProps) {
  const today = new Date();

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1)
  );

  const cells = useMemo(() => {
    return buildCalendar(
      currentDate.getFullYear(),
      currentDate.getMonth()
    );
  }, [currentDate]);

  function previousMonth() {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() - 1,
        1
      )
    );
  }

  function nextMonth() {
    setCurrentDate(
      new Date(
        currentDate.getFullYear(),
        currentDate.getMonth() + 1,
        1
      )
    );
  }

  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">
          {months[currentDate.getMonth()]}{" "}
          {currentDate.getFullYear()}
        </h2>

        <div className="flex gap-2">
          <button
            onClick={previousMonth}
            className="rounded-lg border border-zinc-700 p-2 text-zinc-300 transition hover:border-blue-500"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={nextMonth}
            className="rounded-lg border border-zinc-700 p-2 text-zinc-300 transition hover:border-blue-500"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      <div className="mb-4 grid grid-cols-7 gap-3">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-zinc-500"
          >
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-3">
        {cells.map((day, index) => (
          <CalendarCell
            key={index}
            day={day}
            currentDate={currentDate}
            days={days}
            selectedDate={selectedDate} // ✅ Changed from selectedDay
            onSelect={onSelect} // ✅ Changed from onSelect (now passes Date)
          />
        ))}
      </div>

      <CalendarLegend />
    </div>
  );
}

export default MainCalendar;